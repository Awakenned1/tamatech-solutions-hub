import Link from "next/link";
import { AdminHeader, Empty, Notice, StatusPill, Table, dateTime } from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { cn } from "@/lib/utils";

const statuses = ["all", "new", "contacted", "qualified", "proposal", "won", "lost", "spam"];

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const { supabase } = await requireRole(["sales"]);
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : "all";

  let query = supabase
    .from("leads")
    .select("id,name,email,company,source,services,status,quote_requested,created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (status !== "all") query = query.eq("status", status);
  const { data: leads, error } = await query;

  return (
    <>
      <AdminHeader
        title="Leads"
        description="Enquiries from forms, consultations and the AI assistant."
      />
      <Notice searchParams={params} />
      <nav className="mt-6 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <Link
            key={s}
            href={s === "all" ? "/admin/leads" : `/admin/leads?status=${s}`}
            className={cn(
              "rounded-full px-3 py-1 text-sm capitalize",
              s === status ? "bg-ink text-white" : "bg-white ring-1 ring-line hover:ring-ink/20",
            )}
          >
            {s}
          </Link>
        ))}
      </nav>
      {error && <p className="mt-6 text-sm text-red-600">{error.message}</p>}
      {leads?.length ? (
        <Table head={["Name", "Company", "Source", "Received", "Status"]}>
          {leads.map((l) => (
            <tr key={l.id} className="hover:bg-surface">
              <td className="px-4 py-3">
                <Link
                  href={`/admin/leads/${l.id}`}
                  className="font-medium text-ink hover:text-azure"
                >
                  {l.name}
                </Link>
                <span className="block text-xs text-muted">{l.email}</span>
              </td>
              <td className="px-4 py-3 text-muted">{l.company ?? "–"}</td>
              <td className="px-4 py-3 capitalize">
                {l.source.replace("_", " ")}
                {l.quote_requested && (
                  <span className="ml-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700 normal-case">
                    Quote
                  </span>
                )}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted">{dateTime(l.created_at)}</td>
              <td className="px-4 py-3">
                <StatusPill status={l.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        !error && <Empty>No leads{status !== "all" ? ` with status "${status}"` : ""}.</Empty>
      )}
    </>
  );
}
