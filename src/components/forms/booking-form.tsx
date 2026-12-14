"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { CalendarCheck, LoaderCircle } from "lucide-react";
import { bookableDates, formatBookingDate, meetingFormats, timeSlots } from "@/lib/booking";
import { Button } from "@/components/ui/button";
import { ConsentFields, Field, FormAlert, Honeypot, inputClass } from "./fields";
import { Turnstile, turnstileEnabled } from "./turnstile";
import { cn } from "@/lib/utils";

let cachedDates: string[] | null = null;
const subscribe = () => () => {};
const getDates = () => (cachedDates ??= bookableDates(15));
const getServerDates = () => null;

const chip =
  "flex cursor-pointer items-center justify-center rounded-xl border border-line bg-white px-3 py-2.5 text-sm transition-colors hover:border-ink/20 has-[:checked]:border-azure has-[:checked]:bg-azure has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-azure/20";

export function BookingForm() {
  // Dates depend on "today", so they are computed in the browser only.
  const dates = useSyncExternalStore(subscribe, getDates, getServerDates);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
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
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone") ?? "",
          company: data.get("company") ?? "",
          topic: data.get("topic"),
          preferredDate: data.get("preferredDate") ?? "",
          preferredTime: data.get("preferredTime") ?? "",
          meetingFormat: data.get("meetingFormat") ?? "video",
          notes: data.get("notes") ?? "",
          consent: data.get("consent") === "on",
          marketing: data.get("marketing") === "on",
          website: data.get("website") ?? "",
          turnstileToken: token,
        }),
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
        <CalendarCheck className="mx-auto size-12 text-azure" aria-hidden="true" />
        <h2 className="mt-5 text-2xl font-semibold">Request received</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          We&apos;ll confirm your consultation time by email, usually within one business day. Your
          chosen slot is a request until we confirm it.
        </p>
      </div>
    );
  }

  const err = (n: string) => fields[n];

  return (
    <form onSubmit={onSubmit} className="relative space-y-7">
      <Honeypot />

      <fieldset>
        <legend className="text-sm font-medium text-ink">Preferred date</legend>
        {dates ? (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {dates.map((d, i) => (
              <label key={d} className={chip}>
                <input
                  type="radio"
                  name="preferredDate"
                  value={d}
                  required
                  defaultChecked={i === 0}
                  className="sr-only"
                />
                {formatBookingDate(d)}
              </label>
            ))}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <div key={i} className="h-[42px] animate-pulse rounded-xl bg-surface" />
            ))}
          </div>
        )}
        {err("preferredDate") && (
          <p className="mt-1.5 text-xs text-red-600">{err("preferredDate")}</p>
        )}
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-medium text-ink">Preferred time (SAST)</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {timeSlots.map((t, i) => (
              <label key={t} className={chip}>
                <input
                  type="radio"
                  name="preferredTime"
                  value={t}
                  required
                  defaultChecked={i === 1}
                  className="sr-only"
                />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium text-ink">Format</legend>
          <div className="mt-3 grid gap-2">
            {meetingFormats.map((f, i) => (
              <label key={f.value} className={cn(chip, "justify-start")}>
                <input
                  type="radio"
                  name="meetingFormat"
                  value={f.value}
                  defaultChecked={i === 0}
                  className="sr-only"
                />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="b-name" label="Full name" error={err("name")}>
          <input
            id="b-name"
            name="name"
            required
            autoComplete="name"
            maxLength={120}
            className={inputClass}
          />
        </Field>
        <Field id="b-email" label="Email" error={err("email")}>
          <input
            id="b-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            className={inputClass}
          />
        </Field>
        <Field id="b-phone" label="Phone" optional error={err("phone")}>
          <input
            id="b-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            className={inputClass}
          />
        </Field>
        <Field id="b-company" label="Company" optional>
          <input
            id="b-company"
            name="company"
            autoComplete="organization"
            maxLength={160}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="b-topic" label="What would you like to explore?" error={err("topic")}>
        <input
          id="b-topic"
          name="topic"
          required
          minLength={3}
          maxLength={200}
          placeholder="e.g. Automating how we handle quote requests"
          className={inputClass}
        />
      </Field>
      <Field id="b-notes" label="Anything else we should know?" optional>
        <textarea
          id="b-notes"
          name="notes"
          rows={4}
          maxLength={3000}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      <ConsentFields error={err("consent")} />
      <Turnstile onToken={onToken} resetKey={resetKey} />
      {error && <FormAlert tone="error">{error}</FormAlert>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Free and without obligation. We confirm every booking by email.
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
          {status === "sending" ? "Sending…" : "Request consultation"}
        </Button>
      </div>
    </form>
  );
}
