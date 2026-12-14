"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { budgetRanges, timelines } from "@/content/company";
import { services } from "@/content/services";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ConsentFields, Field, FormAlert, Honeypot, inputClass } from "./fields";
import { Turnstile, turnstileEnabled } from "./turnstile";
import { cn } from "@/lib/utils";

const contactTopics = [
  "General enquiry",
  "New project",
  "Support for an existing project",
  "Partnership",
  "Privacy request (POPIA)",
];

type Status = "idle" | "sending" | "sent" | "error";

export function EnquiryForm({ variant }: { variant: "contact" | "start_project" }) {
  const params = useSearchParams();
  const preselected = params.get("service");
  const presetPackage = params.get("package");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const onToken = useCallback((t: string) => setToken(t), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (turnstileEnabled && !token) {
      setError("Please complete the verification check.");
      return;
    }
    setStatus("sending");
    setError(null);
    setFields({});
    const payload = {
      source: variant,
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone") ?? "",
      company: data.get("company") ?? "",
      services: data.getAll("services"),
      topic: data.get("topic") ?? "",
      budget: data.get("budget") ?? "",
      timeline: data.get("timeline") ?? "",
      message: data.get("message"),
      wantsQuote: data.get("wantsQuote") === "on",
      consent: data.get("consent") === "on",
      marketing: data.get("marketing") === "on",
      website: data.get("website") ?? "",
      turnstileToken: token,
    };
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: Record<string, string>;
      };
      if (!res.ok || !json.ok) {
        setFields(json.fields ?? {});
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setToken("");
      setResetKey((k) => k + 1);
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
        <CircleCheck className="mx-auto size-12 text-emerald-500" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-semibold">Thank you, we&apos;ve got it.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          A member of our team will review your {variant === "contact" ? "message" : "project"} and
          reply within one business day. Any quotation is prepared and approved by our team, and
          nothing is binding until you accept it.
        </p>
      </div>
    );
  }

  const err = (name: string) => fields[name];
  const invalid = (name: string) => (fields[name] ? true : undefined);

  return (
    <form
      onSubmit={onSubmit}
      noValidate={false}
      className="relative space-y-6"
      aria-describedby="form-note"
    >
      <Honeypot />

      {variant === "start_project" && (
        <fieldset>
          <legend className="text-sm font-medium text-ink">What can we help with?</legend>
          <p className="mt-1 text-xs text-muted">Choose all that apply.</p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {services.map((s) => (
              <label
                key={s.slug}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm transition-colors hover:border-ink/20 has-[:checked]:border-azure has-[:checked]:bg-azure-50"
              >
                <input
                  type="checkbox"
                  name="services"
                  value={s.slug}
                  defaultChecked={preselected === s.slug}
                  className="size-4 accent-azure"
                />
                <Icon name={s.icon} className="size-4 text-azure" />
                <span className="font-medium">{s.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={err("name")}>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            maxLength={120}
            className={inputClass}
            aria-invalid={invalid("name")}
          />
        </Field>
        <Field id="email" label="Email" error={err("email")}>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            className={inputClass}
            aria-invalid={invalid("email")}
          />
        </Field>
        <Field id="phone" label="Phone" optional error={err("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            className={inputClass}
            aria-invalid={invalid("phone")}
          />
        </Field>
        <Field id="company" label="Company" optional error={err("company")}>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={160}
            className={inputClass}
          />
        </Field>
      </div>

      {variant === "contact" ? (
        <Field id="topic" label="Topic">
          <select id="topic" name="topic" className={inputClass} defaultValue={contactTopics[0]}>
            {contactTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="budget" label="Budget range" optional hint="Helps us propose the right scope.">
            <select id="budget" name="budget" className={inputClass} defaultValue="">
              <option value="">Select a range</option>
              {budgetRanges.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
          <Field id="timeline" label="Timeline" optional>
            <select id="timeline" name="timeline" className={inputClass} defaultValue="">
              <option value="">Select a timeline</option>
              {timelines.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>
      )}

      <Field
        id="message"
        label={variant === "contact" ? "Message" : "Tell us about your project"}
        error={err("message")}
        hint={
          variant === "start_project"
            ? "Your goals, who it's for, anything you already have in place."
            : undefined
        }
      >
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={variant === "contact" ? 5 : 6}
          defaultValue={
            presetPackage ? `I'm interested in the ${presetPackage} package.\n\n` : undefined
          }
          className={cn(inputClass, "resize-y")}
          aria-invalid={invalid("message")}
        />
      </Field>

      {variant === "start_project" && (
        <label className="flex gap-3 text-sm text-ink/80">
          <input type="checkbox" name="wantsQuote" className="mt-0.5 size-4 accent-azure" />
          <span>
            I&apos;d like a written quotation. It will be prepared and approved by the TamaTech
            team.
          </span>
        </label>
      )}

      <ConsentFields error={err("consent")} />
      <Turnstile onToken={onToken} resetKey={resetKey} />

      {error && <FormAlert tone="error">{error}</FormAlert>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs text-muted">
          We reply within one business day. No spam, ever.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          arrow={status !== "sending"}
        >
          {status === "sending" && (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          )}
          {status === "sending"
            ? "Sending…"
            : variant === "contact"
              ? "Send message"
              : "Submit project"}
        </Button>
      </div>
    </form>
  );
}
