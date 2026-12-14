import Link from "next/link";
import {
  AdminHeader,
  AdminLinkButton,
  Empty,
  Notice,
  StatusPill,
  Table,
} from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";

export default async function TestimonialsAdmin({
  searchParams,
}: PageProps<"/admin/testimonials">) {
  const { supabase } = await requireRole(["editor"]);
  const sp = await searchParams;
  const { data, error } = await supabase
    .from("testimonials")
    .select("id,quote,author_name,company,verified,consent_to_publish,published")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminHeader
        title="Testimonials"
        description="Only verified quotes with the author's written consent can be published. The homepage section stays hidden until at least one is."
        action={<AdminLinkButton href="/admin/testimonials/new">Add testimonial</AdminLinkButton>}
      />
      <Notice searchParams={sp} />
      {error && <p className="mt-6 text-sm text-red-600">{error.message}</p>}
      {data?.length ? (
        <Table head={["Quote", "Author", "Verified", "Consent", "Status"]}>
          {data.map((t) => (
            <tr key={t.id} className="hover:bg-surface">
              <td className="max-w-md px-4 py-3">
                <Link
                  href={`/admin/testimonials/${t.id}`}
                  className="line-clamp-2 hover:text-azure"
                >
                  &ldquo;{t.quote}&rdquo;
                </Link>
              </td>
              <td className="px-4 py-3">
                {t.author_name}
                <span className="block text-xs text-muted">{t.company}</span>
              </td>
              <td className="px-4 py-3">{t.verified ? "Yes" : "No"}</td>
              <td className="px-4 py-3">{t.consent_to_publish ? "Yes" : "No"}</td>
              <td className="px-4 py-3">
                <StatusPill status={t.published ? "published" : "draft"} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        !error && (
          <Empty>
            No testimonials yet. Add them only from real clients, with their permission.
          </Empty>
        )
      )}
    </>
  );
}
