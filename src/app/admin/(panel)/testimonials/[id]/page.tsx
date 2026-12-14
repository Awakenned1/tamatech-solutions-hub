import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminField, AdminHeader, Card, Notice, adminInput, dateTime } from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { deleteTestimonial, saveTestimonial } from "../../actions";

export default async function TestimonialEditor({
  params,
  searchParams,
}: PageProps<"/admin/testimonials/[id]">) {
  const { supabase } = await requireRole(["editor"]);
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const [{ data: t }, { data: projects }] = await Promise.all([
    isNew
      ? Promise.resolve({ data: null })
      : supabase.from("testimonials").select("*").eq("id", id).maybeSingle(),
    supabase.from("projects").select("id,client").order("client"),
  ]);
  if (!isNew && !t) notFound();

  return (
    <>
      <Link href="/admin/testimonials" className="text-sm text-muted hover:text-ink">
        ← Testimonials
      </Link>
      <div className="mt-3">
        <AdminHeader title={isNew ? "Add testimonial" : t!.author_name} />
      </div>
      <Notice searchParams={sp} />
      <form action={saveTestimonial} className="mt-6 grid gap-6 lg:grid-cols-3">
        <input type="hidden" name="id" value={isNew ? "" : t!.id} />
        <Card className="space-y-5 lg:col-span-2">
          <AdminField
            label="Quote"
            hint="Exactly as the client approved it. Don't edit their wording without permission."
          >
            <textarea
              name="quote"
              rows={6}
              required
              defaultValue={t?.quote ?? ""}
              className={adminInput}
            />
          </AdminField>
          <div className="grid gap-5 sm:grid-cols-3">
            <AdminField label="Name">
              <input
                name="author_name"
                required
                defaultValue={t?.author_name ?? ""}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="Role">
              <input
                name="author_role"
                defaultValue={t?.author_role ?? ""}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="Company">
              <input name="company" defaultValue={t?.company ?? ""} className={adminInput} />
            </AdminField>
          </div>
          <AdminField label="Related project">
            <select name="project_id" defaultValue={t?.project_id ?? ""} className={adminInput}>
              <option value="">None</option>
              {projects?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.client}
                </option>
              ))}
            </select>
          </AdminField>
        </Card>
        <Card className="space-y-4">
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              name="verified"
              defaultChecked={t?.verified}
              className="mt-0.5 accent-azure"
            />
            <span>
              Verified: I confirmed this came from the named person
              {t?.verified_at ? ` (verified ${dateTime(t.verified_at)})` : ""}
            </span>
          </label>
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              name="consent_to_publish"
              defaultChecked={t?.consent_to_publish}
              className="mt-0.5 accent-azure"
            />
            <span>The author gave written consent to publish their name and quote</span>
          </label>
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              name="published"
              defaultChecked={t?.published}
              className="mt-0.5 accent-azure"
            />
            <span>Published on the website</span>
          </label>
          <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
            Save
          </button>
        </Card>
      </form>
      {!isNew && (
        <form action={deleteTestimonial} className="mt-6">
          <input type="hidden" name="id" value={t!.id} />
          <button className="text-xs text-red-600 hover:underline">Delete testimonial</button>
        </form>
      )}
    </>
  );
}
