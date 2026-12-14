import Link from "next/link";
import {
  AdminHeader,
  AdminLinkButton,
  Notice,
  StatusPill,
  Table,
  dateTime,
} from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { importStarterPosts } from "../actions";

export default async function PostsAdmin({ searchParams }: PageProps<"/admin/posts">) {
  const { supabase } = await requireRole(["editor"]);
  const sp = await searchParams;
  const { data: posts, error } = await supabase
    .from("posts")
    .select("id,slug,title,category,status,published_at,updated_at")
    .order("updated_at", { ascending: false });

  return (
    <>
      <AdminHeader
        title="Insights"
        description="Articles on /insights, written in Markdown."
        action={<AdminLinkButton href="/admin/posts/new">New article</AdminLinkButton>}
      />
      <Notice searchParams={sp} />
      {error && <p className="mt-6 text-sm text-red-600">{error.message}</p>}
      {posts?.length ? (
        <Table head={["Title", "Category", "Published", "Status"]}>
          {posts.map((p) => (
            <tr key={p.id} className="hover:bg-surface">
              <td className="px-4 py-3">
                <Link href={`/admin/posts/${p.id}`} className="font-medium hover:text-azure">
                  {p.title}
                </Link>
                <span className="block text-xs text-muted">/insights/{p.slug}</span>
              </td>
              <td className="px-4 py-3 text-muted">{p.category}</td>
              <td className="px-4 py-3 whitespace-nowrap text-muted">{dateTime(p.published_at)}</td>
              <td className="px-4 py-3">
                <StatusPill status={p.status} />
              </td>
            </tr>
          ))}
        </Table>
      ) : (
        !error && (
          <div className="mt-6 rounded-2xl border border-dashed border-ink/15 bg-white p-10 text-center text-sm text-muted">
            <p>
              The website is showing three built-in starter articles. Import them to edit them here.
            </p>
            <form action={importStarterPosts} className="mt-4">
              <button className="h-9 rounded-full bg-ink px-5 text-sm font-medium text-white">
                Import starter articles
              </button>
            </form>
          </div>
        )
      )}
    </>
  );
}
