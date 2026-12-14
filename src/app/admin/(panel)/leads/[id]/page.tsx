import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import {
  AdminField,
  AdminHeader,
  Card,
  Notice,
  StatusPill,
  adminInput,
  dateTime,
} from "@/components/admin/ui";
import { hasRole, requireRole } from "@/lib/auth/staff";
import { deleteLead, updateLead } from "../../actions";

const statuses = ["new", "contacted", "qualified", "proposal", "won", "lost", "spam"];

export default async function LeadPage({ params, searchParams }: PageProps<"/admin/leads/[id]">) {
  const { staff, supabase } = await requireRole(["sales"]);
  const { id } = await params;
  const sp = await searchParams;
  const { data: lead } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!lead) notFound();

  const rows: [string, React.ReactNode][] = [
    [
      "Email",
      <a key="e" href={`mailto:${lead.email}`} className="text-azure">
        {lead.email}
      </a>,
    ],
    [
      "Phone",
      lead.phone ? (
        <a key="p" href={`tel:${lead.phone}`} className="text-azure">
          {lead.phone}
        </a>
      ) : (
        "–"
      ),
    ],
    ["Company", lead.company ?? "–"],
    ["Source", String(lead.source).replace("_", " ")],
    [
      "Services",
      (lead.services as string[])
        .map((s) => services.find((x) => x.slug === s)?.name ?? s)
        .join(", ") || "–",
    ],
    ["Budget", lead.budget_range ?? "–"],
    ["Timeline", lead.timeline ?? "–"],
    ["Marketing consent", lead.consent_marketing ? "Yes" : "No"],
    ["Received", dateTime(lead.created_at)],
    ["CRM sync", lead.crm_synced_at ? dateTime(lead.crm_synced_at) : "Not synced"],
  ];

  return (
    <>
      <Link href="/admin/leads" className="text-sm text-muted hover:text-ink">
        ← Leads
      </Link>
      <div className="mt-3">
        <AdminHeader
          title={lead.name}
          description={lead.company ?? undefined}
          action={<StatusPill status={lead.status} />}
        />
      </div>
      <Notice searchParams={sp} />
      {lead.quote_requested && (
        <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
          This lead asked for a quotation. Prepare it, have it approved by an authorised person, and
          send it from your normal business email. Nothing has been sent automatically.
        </p>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="font-semibold">Message</h2>
          <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap text-ink/85">
            {lead.message ?? "–"}
          </p>
          {lead.details && Object.keys(lead.details).length > 0 && (
            <pre className="mt-4 overflow-x-auto rounded-lg bg-surface p-3 text-xs">
              {JSON.stringify(lead.details, null, 2)}
            </pre>
          )}
          <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-6 text-sm sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card>
          <form action={updateLead} className="space-y-4">
            <input type="hidden" name="id" value={lead.id} />
            <AdminField label="Status">
              <select name="status" defaultValue={lead.status} className={adminInput}>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </AdminField>
            <AdminField label="Internal notes">
              <textarea
                name="notes"
                rows={8}
                defaultValue={lead.notes ?? ""}
                className={adminInput}
              />
            </AdminField>
            <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
              Save
            </button>
          </form>
          {hasRole(staff, ["admin"]) && (
            <form action={deleteLead} className="mt-6 border-t border-line pt-4">
              <input type="hidden" name="id" value={lead.id} />
              <button className="text-xs text-red-600 hover:underline">
                Delete lead permanently (e.g. POPIA deletion request)
              </button>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}
