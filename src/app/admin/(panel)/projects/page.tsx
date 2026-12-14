import Image from "next/image";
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

export default async function ProjectsAdmin({ searchParams }: PageProps<"/admin/projects">) {
  const { supabase } = await requireRole(["editor"]);
  const sp = await searchParams;
  const { data: projects, error } = await supabase
    .from("projects")
    .select("id,slug,client,summary,cover_image,featured,published,sort_order")
    .order("sort_order");

  return (
    <>
      <AdminHeader
        title="Portfolio"
        description="Case studies on /work. Only publish real work with the client's approval, and never estimate results."
        action={<AdminLinkButton href="/admin/projects/new">New project</AdminLinkButton>}
      />
      <Notice searchParams={sp} />
      {error && <p className="mt-6 text-sm text-red-600">{error.message}</p>}
      {projects?.length ? (
        <Table head={["", "Client", "Order", "Featured", "Status"]}>
          {projects.map((p) => (
            <tr key={p.id} className="hover:bg-surface">
              <td className="w-24 px-4 py-3">
                {p.cover_image && (
                  <Image
                    src={p.cover_image}
                    alt=""
                    width={80}
                    height={50}
                    className="rounded-md object-cover object-top ring-1 ring-line"
                  />
                )}
              </td>
              <td className="px-4 py-3">
                <Link href={`/admin/projects/${p.id}`} className="font-medium hover:text-azure">
                  {p.client}
                </Link>
                <span className="block text-xs text-muted">{p.summary}</span>
              </td>
              <td className="px-4 py-3 text-muted">{p.sort_order}</td>
              <td className="px-4 py-3">{p.featured ? "Yes" : "–"}</td>
              <td className="px-4 py-3">
                <StatusPill status={p.published ? "published" : "draft"} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        !error && (
          <Empty>
            No projects in the database. The website is showing the built-in portfolio until you add
            some.
          </Empty>
        )
      )}
    </>
  );
}
