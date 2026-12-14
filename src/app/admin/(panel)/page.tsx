import Link from "next/link";
import { AdminHeader, Card, Notice, StatusPill, dateTime } from "@/components/admin/ui";
import { hasRole, requireRole } from "@/lib/auth/staff";

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const { staff, supabase } = await requireRole(["sales", "editor"]);
  const params = await searchParams;
  const sales = hasRole(staff, ["sales"]);

  const [newLeads, requested, recent] = sales
    ? await Promise.all([
        supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
        supabase
          .from("bookings")
          .select("id", { count: "exact", head: true })
          .eq("status", "requested"),
        supabase
          .from("leads")
          .select("id,name,company,source,status,quote_requested,created_at")
          .order("created_at", { ascending: false })
          .limit(8),
      ])
    : [null, null, null];

  return (
    <>
      <AdminHeader title="Dashboard" description={`Signed in as ${staff.email}`} />
      <Notice searchParams={params} />
      {sales ? (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Card>
              <p className="text-sm text-muted">New leads</p>
              <p className="mt-2 font-display text-4xl font-semibold">{newLeads?.count ?? 0}</p>
              <Link href="/admin/leads?status=new" className="mt-3 inline-block text-sm text-azure">
                Review →
              </Link>
            </Card>
            <Card>
              <p className="text-sm text-muted">Consultations to confirm</p>
              <p className="mt-2 font-display text-4xl font-semibold">{requested?.count ?? 0}</p>
              <Link href="/admin/bookings" className="mt-3 inline-block text-sm text-azure">
                Confirm →
              </Link>
            </Card>
            <Card className="bg-midnight text-white ring-midnight">
              <p className="text-sm text-white/60">Reminder</p>
              <p className="mt-2 text-sm leading-relaxed">
                Quotes and commitments are always prepared and approved by a person. The website and
                AI assistant never send them automatically.
              </p>
            </Card>
          </div>
          <h2 className="mt-10 text-lg font-semibold">Latest leads</h2>
          <ul className="mt-4 divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
            {(recent?.data ?? []).map((l) => (
              <li key={l.id}>
                <Link
                  href={`/admin/leads/${l.id}`}
                  className="flex flex-wrap items-center gap-3 px-5 py-4 text-sm hover:bg-surface"
                >
                  <span className="font-medium">{l.name}</span>
                  {l.company && <span className="text-muted">{l.company}</span>}
                  {l.quote_requested && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700">
                      Quote requested
                    </span>
                  )}
                  <span className="ml-auto flex items-center gap-3 text-xs text-muted">
                    {l.source.replace("_", " ")} · {dateTime(l.created_at)}{" "}
                    <StatusPill status={l.status} />
                  </span>
                </Link>
              </li>
            ))}
            {!recent?.data?.length && (
              <li className="px-5 py-8 text-center text-sm text-muted">No leads yet.</li>
            )}
          </ul>
        </>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { href: "/admin/projects", t: "Portfolio", d: "Add and edit case studies." },
            { href: "/admin/posts", t: "Insights", d: "Write and publish articles." },
            {
              href: "/admin/testimonials",
              t: "Testimonials",
              d: "Verify and publish client quotes.",
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-2xl bg-white p-6 ring-1 ring-line hover:ring-azure/40"
            >
              <p className="font-display font-semibold">{c.t}</p>
              <p className="mt-1 text-sm text-muted">{c.d}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
