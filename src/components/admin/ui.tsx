import Link from "next/link";
import { cn } from "@/lib/utils";

export function AdminHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Notice({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const error = typeof searchParams.error === "string" ? searchParams.error : null;
  if (error) {
    return (
      <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
        {error}
      </p>
    );
  }
  if (searchParams.saved) {
    return (
      <p role="status" className="mt-6 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        Saved.
      </p>
    );
  }
  if (searchParams.deleted) {
    return (
      <p role="status" className="mt-6 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        Deleted.
      </p>
    );
  }
  if (searchParams.denied) {
    return (
      <p role="alert" className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Your role doesn&apos;t have access to that area.
      </p>
    );
  }
  return null;
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-white p-6 ring-1 ring-line", className)}>{children}</div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone: Record<string, string> = {
    new: "bg-azure-50 text-azure-600",
    requested: "bg-azure-50 text-azure-600",
    contacted: "bg-aqua-50 text-aqua",
    qualified: "bg-aqua-50 text-aqua",
    proposal: "bg-amber-50 text-amber-700",
    confirmed: "bg-emerald-50 text-emerald-700",
    won: "bg-emerald-50 text-emerald-700",
    completed: "bg-emerald-50 text-emerald-700",
    published: "bg-emerald-50 text-emerald-700",
    lost: "bg-surface text-muted",
    cancelled: "bg-surface text-muted",
    spam: "bg-red-50 text-red-700",
    draft: "bg-surface text-muted",
  };
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        tone[status] ?? "bg-surface text-muted",
      )}
    >
      {status}
    </span>
  );
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs tracking-wide text-muted uppercase">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center text-sm text-muted">
      {children}
    </p>
  );
}

export function AdminLinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-10 items-center rounded-full bg-azure px-5 text-sm font-medium text-white hover:bg-azure-600"
    >
      {children}
    </Link>
  );
}

export const adminInput =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-azure focus:ring-4 focus:ring-azure/10 focus:outline-none";

export function AdminField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {children}
      {hint && <span className="mt-1 block text-xs font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function dateTime(value: string | null) {
  if (!value) return "–";
  return new Intl.DateTimeFormat("en-ZA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Johannesburg",
  }).format(new Date(value));
}
