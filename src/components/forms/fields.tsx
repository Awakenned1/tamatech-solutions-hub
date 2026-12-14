import Link from "next/link";
import { cn } from "@/lib/utils";

export const inputClass =
  "block w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.9375rem] text-ink shadow-xs transition-colors placeholder:text-muted/60 hover:border-ink/20 focus:border-azure focus:ring-4 focus:ring-azure/10 focus:outline-none aria-[invalid=true]:border-red-400";

export function Field({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between text-sm font-medium text-ink"
      >
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** POPIA consent: required privacy acknowledgement plus separate, optional marketing opt-in. */
export function ConsentFields({ error }: { error?: string }) {
  return (
    <fieldset className="space-y-3 rounded-xl bg-surface p-4">
      <legend className="sr-only">Privacy</legend>
      <label className="flex gap-3 text-sm leading-relaxed text-ink/80">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={error ? true : undefined}
          className="mt-1 size-4 shrink-0 rounded border-line accent-azure"
        />
        <span>
          I agree that TamaTech may use these details to respond to my enquiry, as described in the{" "}
          <Link
            href="/privacy"
            className="font-medium text-azure underline underline-offset-2"
            target="_blank"
          >
            privacy notice
          </Link>
          .
        </span>
      </label>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <label className="flex gap-3 text-sm leading-relaxed text-ink/80">
        <input
          type="checkbox"
          name="marketing"
          className="mt-1 size-4 shrink-0 rounded border-line accent-azure"
        />
        <span>Send me occasional insights and updates. You can unsubscribe at any time.</span>
      </label>
    </fieldset>
  );
}

/** Hidden from people; bots that fill every field reveal themselves. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormAlert({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: React.ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl px-4 py-3 text-sm",
        tone === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800",
      )}
    >
      {children}
    </div>
  );
}
