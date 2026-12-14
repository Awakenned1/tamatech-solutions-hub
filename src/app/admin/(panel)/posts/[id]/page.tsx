import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminField, AdminHeader, Card, Notice, adminInput } from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { deletePost, savePost } from "../../actions";

export default async function PostEditor({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  const { supabase } = await requireRole(["editor"]);
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const { data: p } = isNew
    ? { data: null }
    : await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!isNew && !p) notFound();

  return (
    <>
      <Link href="/admin/posts" className="text-sm text-muted hover:text-ink">
        ← Insights
      </Link>
      <div className="mt-3">
        <AdminHeader
          title={isNew ? "New article" : p!.title}
          action={
            !isNew && p!.status === "published" ? (
              <Link href={`/insights/${p!.slug}`} target="_blank" className="text-sm text-azure">
                View live →
              </Link>
            ) : undefined
          }
        />
      </div>
      <Notice searchParams={sp} />
      <form action={savePost} className="mt-6 grid gap-6 lg:grid-cols-3">
        <input type="hidden" name="id" value={isNew ? "" : p!.id} />
        <Card className="space-y-5 lg:col-span-2">
          <AdminField label="Title">
            <input name="title" required defaultValue={p?.title ?? ""} className={adminInput} />
          </AdminField>
          <AdminField label="Excerpt" hint="One or two sentences for cards and search results.">
            <textarea
              name="excerpt"
              rows={2}
              defaultValue={p?.excerpt ?? ""}
              className={adminInput}
            />
          </AdminField>
          <AdminField
            label="Body (Markdown)"
            hint="Use ## for headings, - for lists, **bold**, [links](/contact)."
          >
            <textarea
              name="body"
              rows={22}
              defaultValue={p?.body ?? ""}
              className={`${adminInput} font-mono text-[13px]`}
            />
          </AdminField>
        </Card>
        <div className="space-y-6">
          <Card className="space-y-4">
            <AdminField label="Slug" hint="Leave blank to generate from the title.">
              <input name="slug" defaultValue={p?.slug ?? ""} className={adminInput} />
            </AdminField>
            <AdminField label="Category">
              <input
                name="category"
                defaultValue={p?.category ?? "Insights"}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="Tags" hint="Comma separated.">
              <input name="tags" defaultValue={(p?.tags ?? []).join(", ")} className={adminInput} />
            </AdminField>
            <AdminField label="Author">
              <input
                name="author_name"
                defaultValue={p?.author_name ?? "TamaTech"}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="Cover image URL">
              <input
                name="cover_image"
                defaultValue={p?.cover_image ?? ""}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="…or upload">
              <input
                name="cover_file"
                type="file"
                accept="image/webp,image/png,image/jpeg,image/avif"
                className="mt-1.5 block w-full text-sm"
              />
            </AdminField>
          </Card>
          <Card className="space-y-4">
            <AdminField label="SEO title" hint="Optional.">
              <input name="seo_title" defaultValue={p?.seo_title ?? ""} className={adminInput} />
            </AdminField>
            <AdminField label="SEO description" hint="Optional, ~155 characters.">
              <textarea
                name="seo_description"
                rows={3}
                defaultValue={p?.seo_description ?? ""}
                className={adminInput}
              />
            </AdminField>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="published"
                defaultChecked={p?.status === "published"}
                className="accent-azure"
              />{" "}
              Published
            </label>
            <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
              Save article
            </button>
          </Card>
        </div>
      </form>
      {!isNew && (
        <form action={deletePost} className="mt-6">
          <input type="hidden" name="id" value={p!.id} />
          <button className="text-xs text-red-600 hover:underline">Delete article</button>
        </form>
      )}
    </>
  );
}
