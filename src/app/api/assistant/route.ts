import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { buildRequestContext, buildSystemPrompt } from "@/lib/assistant/prompt";
import { createAssistantTools } from "@/lib/assistant/tools";
import { getProjects } from "@/lib/data/projects";
import { getClientIp, hashIp, isSameOrigin, rateLimit } from "@/lib/security/request";

export const maxDuration = 60;

const MODEL = process.env.ASSISTANT_MODEL || "claude-opus-5-5";
const MAX_JSON_RETRIES = 1;

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(30),
});

type StreamEvent =
  | { type: "turn" }
  | { type: "text"; text: string }
  | { type: "tool"; name: string }
  | { type: "retry" }
  | { type: "done" }
  | { type: "error"; message: string };

function isToolJsonError(err: unknown) {
  return (
    err instanceof Anthropic.AnthropicError &&
    !(err instanceof Anthropic.APIError) &&
    err.message.includes("parse tool parameter JSON")
  );
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { ok: false, error: "The assistant is not available right now." },
      { status: 503 },
    );
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const ipHash = hashIp(getClientIp(request));
  if (!(await rateLimit("assistant", ipHash, 40, 3600))) {
    return NextResponse.json(
      { ok: false, error: "You've sent a lot of messages. Please try again a little later." },
      { status: 429 },
    );
  }

  let parsed;
  try {
    const raw = await request.text();
    if (raw.length > 40_000) throw new Error("too large");
    parsed = bodySchema.safeParse(JSON.parse(raw));
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Normalise: start with a user turn, alternate roles, end with the visitor's message.
  const history: Anthropic.Beta.Messages.BetaMessageParam[] = [];
  for (const m of parsed.data.messages) {
    const last = history.at(-1);
    if (!last && m.role !== "user") continue;
    if (last && last.role === m.role) {
      last.content = `${last.content as string}\n\n${m.content}`;
    } else {
      history.push({ role: m.role, content: m.content });
    }
  }
  if (history.at(-1)?.role !== "user") {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const client = new Anthropic();
  const projects = await getProjects();

  const params = {
    model: MODEL,
    max_tokens: 2048,
    system: [
      {
        type: "text" as const,
        text: buildSystemPrompt(projects),
        cache_control: { type: "ephemeral" as const },
      },
      { type: "text" as const, text: buildRequestContext() },
    ],
    messages: history,
    tools: createAssistantTools({ ipHash }),
    max_iterations: 4,
    // Send the full (text-only) history each turn rather than keeping a server-side thread.
    thread: false as const,
    output_config: { effort: "low" as const },
    // Server-side fallback if the primary model declines a request.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default" as const,
  } satisfies Anthropic.Beta.Messages.BetaToolRunnerParams;

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: StreamEvent) =>
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));

      let runner = client.beta.messages.toolRunner({ ...params, stream: true });
      let retries = 0;

      try {
        outer: while (true) {
          try {
            for await (const turn of runner) {
              send({ type: "turn" });
              for await (const event of turn) {
                if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
                  send({ type: "text", text: event.delta.text });
                } else if (
                  event.type === "content_block_start" &&
                  event.content_block.type === "tool_use"
                ) {
                  send({ type: "tool", name: event.content_block.name });
                }
              }
              const message = await turn.finalMessage();
              if (message.stop_reason === "refusal") {
                send({
                  type: "text",
                  text: "\n\nI'm not able to help with that. Is there anything about TamaTech's services I can help with?",
                });
                break outer;
              }
              const hasToolUse = message.content.some((b) => b.type === "tool_use");
              if (message.stop_reason === "max_tokens" && hasToolUse) {
                send({
                  type: "error",
                  message: "Something went wrong. Please try again or use the contact form.",
                });
                break outer;
              }
            }
            break;
          } catch (err) {
            if (isToolJsonError(err) && retries < MAX_JSON_RETRIES) {
              retries += 1;
              send({ type: "retry" });
              runner = client.beta.messages.toolRunner({ ...runner.params, stream: true });
              continue;
            }
            throw err;
          }
        }
        send({ type: "done" });
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError || err instanceof Anthropic.OverloadedError) {
          console.error("Assistant capacity error", err.status);
          send({ type: "error", message: "The assistant is busy. Please try again in a moment." });
        } else if (err instanceof Anthropic.APIError) {
          console.error("Assistant API error", err.status, err.message);
          send({ type: "error", message: "The assistant is unavailable right now." });
        } else {
          console.error("Assistant error", err);
          send({ type: "error", message: "Something went wrong. Please try again." });
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
