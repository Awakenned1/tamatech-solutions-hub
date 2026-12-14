import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels, type WorkCategory } from "@/content/categories";
import { AdminField, AdminHeader, Card, Notice, adminInput } from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { deleteProject, saveProject } from "../../actions";

export default async function ProjectEditor({
  params,
  searchParams,
}: PageProps<"/admin/projects/[id]">) {
  const { supabase } = await requireRole(["editor"]);
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const { data: p } = isNew
    ? { data: null }
    : await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (!isNew && !p) notFound();

  return (
    <>
      <Link href="/admin/projects" className="text-sm text-muted hover:text-ink">
        ← Portfolio
      </Link>
      <div className="mt-3">
        <AdminHeader
          title={isNew ? "New project" : p!.client}
          action={
            !isNew && p!.published ? (
              <Link href={`/work/${p!.slug}`} className="text-sm text-azure" target="_blank">
                View live →
              </Link>
            ) : undefined
          }
        />
      </div>
      <Notice searchParams={sp} />
      <form action={saveProject} className="mt-6 grid gap-6 lg:grid-cols-3">
        <input type="hidden" name="id" value={isNew ? "" : p!.id} />
        <Card className="space-y-5 lg:col-span-2">
          <div className="grid gap-5 sm:grid-cols-2">
            <AdminField label="Client">
              <input name="client" required defaultValue={p?.client ?? ""} className={adminInput} />
            </AdminField>
            <AdminField label="Slug" hint="URL: /work/slug. Leave blank to generate.">
              <input name="slug" defaultValue={p?.slug ?? ""} className={adminInput} />
            </AdminField>
          </div>
          <AdminField label="Title">
            <input name="title" required defaultValue={p?.title ?? ""} className={adminInput} />
          </AdminField>
          <AdminField label="Short summary" hint="A few words, shown on cards.">
            <input name="summary" defaultValue={p?.summary ?? ""} className={adminInput} />
          </AdminField>
          <AdminField
            label="Overview (Markdown)"
            hint="What the client does and what was built. Facts only."
          >
            <textarea
              name="overview"
              rows={8}
              defaultValue={p?.overview ?? ""}
              className={adminInput}
            />
          </AdminField>
          <AdminField label="Deliverables" hint="One per line.">
            <textarea
              name="deliverables"
              rows={5}
              defaultValue={(p?.deliverables ?? []).join("\n")}
              className={adminInput}
            />
          </AdminField>
          <AdminField
            label="Results (Markdown)"
            hint="Only real, client-approved outcomes. Leave empty if none."
          >
            <textarea
              name="results"
              rows={4}
              defaultValue={p?.results ?? ""}
              className={adminInput}
            />
          </AdminField>
        </Card>
        <div className="space-y-6">
          <Card className="space-y-4">
            <fieldset>
              <legend className="text-sm font-medium">Divisions</legend>
              <div className="mt-2 space-y-1.5">
                {(Object.keys(categoryLabels) as WorkCategory[]).map((c) => (
                  <label key={c} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="categories"
                      value={c}
                      defaultChecked={p?.categories?.includes(c)}
                      className="accent-azure"
                    />
                    {categoryLabels[c]}
                  </label>
                ))}
              </div>
            </fieldset>
            <AdminField label="Industry">
              <input name="industry" defaultValue={p?.industry ?? ""} className={adminInput} />
            </AdminField>
            <AdminField label="Services" hint="Comma separated.">
              <input
                name="services"
                defaultValue={(p?.services ?? []).join(", ")}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="Live URL">
              <input name="url" type="url" defaultValue={p?.url ?? ""} className={adminInput} />
            </AdminField>
            <div className="grid grid-cols-2 gap-3">
              <AdminField label="Year">
                <input
                  name="year"
                  type="number"
                  min={2000}
                  max={2100}
                  defaultValue={p?.year ?? ""}
                  className={adminInput}
                />
              </AdminField>
              <AdminField label="Order">
                <input
                  name="sort_order"
                  type="number"
                  defaultValue={p?.sort_order ?? 100}
                  className={adminInput}
                />
              </AdminField>
            </div>
          </Card>
          <Card className="space-y-4">
            <AdminField label="Cover image URL" hint="1200×750 screenshot works best.">
              <input
                name="cover_image"
                defaultValue={p?.cover_image ?? ""}
                className={adminInput}
              />
            </AdminField>
            <AdminField label="…or upload a new cover">
              <input
                name="cover_file"
                type="file"
                accept="image/webp,image/png,image/jpeg,image/avif"
                className="mt-1.5 block w-full text-sm"
              />
            </AdminField>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={p?.featured}
                className="accent-azure"
              />{" "}
              Featured on homepage
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="published"
                defaultChecked={p?.published}
                className="accent-azure"
              />{" "}
              Published (client approved)
            </label>
            <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
              Save project
            </button>
          </Card>
        </div>
      </form>
      {!isNew && (
        <form action={deleteProject} className="mt-6">
          <input type="hidden" name="id" value={p!.id} />
          <button className="text-xs text-red-600 hover:underline">Delete project</button>
        </form>
      )}
    </>
  );
}
