"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { seedPosts } from "@/content/posts";
import { site } from "@/content/site";
import { requireRole, type StaffRole } from "@/lib/auth/staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/server";

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const lines = (fd: FormData, key: string) =>
  text(fd, key)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
const list = (fd: FormData, key: string) =>
  text(fd, key)
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);
const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
const back = (path: string, error: string): never =>
  redirect(`${path}${path.includes("?") ? "&" : "?"}error=${encodeURIComponent(error)}`);

const IMAGE_TYPES = ["image/webp", "image/png", "image/jpeg", "image/avif"];

async function uploadImage(file: File, folder: string) {
  if (!file || file.size === 0) return null;
  if (!IMAGE_TYPES.includes(file.type)) throw new Error("Images must be WebP, PNG, JPEG or AVIF.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Images must be smaller than 5 MB.");
  const { supabase } = await requireRole(["editor"]);
  const ext = file.type.split("/")[1]!.replace("jpeg", "jpg");
  const path = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

/* ───────────── Session ───────────── */

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}

export async function updatePassword(formData: FormData) {
  const supabase = await createSessionClient();
  if (!supabase) return back("/admin/account", "Supabase is not configured.");
  const password = text(formData, "password");
  if (password.length < 12) return back("/admin/account", "Use at least 12 characters.");
  if (password !== text(formData, "confirm"))
    return back("/admin/account", "Passwords don't match.");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return back("/admin/account", error.message);
  redirect("/admin/account?saved=1");
}

/* ───────────── Leads & bookings (sales) ───────────── */

const leadStatuses = ["new", "contacted", "qualified", "proposal", "won", "lost", "spam"];

export async function updateLead(formData: FormData) {
  const { supabase } = await requireRole(["sales"]);
  const id = text(formData, "id");
  const status = text(formData, "status");
  if (!leadStatuses.includes(status)) return back(`/admin/leads/${id}`, "Invalid status.");
  const { error } = await supabase
    .from("leads")
    .update({ status, notes: text(formData, "notes") || null })
    .eq("id", id);
  if (error) return back(`/admin/leads/${id}`, error.message);
  revalidatePath("/admin/leads");
  redirect(`/admin/leads/${id}?saved=1`);
}

export async function deleteLead(formData: FormData) {
  const { supabase } = await requireRole(["admin"]);
  const id = text(formData, "id");
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) return back(`/admin/leads/${id}`, error.message);
  revalidatePath("/admin/leads");
  redirect("/admin/leads?deleted=1");
}

const bookingStatuses = ["requested", "confirmed", "completed", "cancelled"];

export async function updateBooking(formData: FormData) {
  const { supabase } = await requireRole(["sales"]);
  const id = text(formData, "id");
  const status = text(formData, "status");
  if (!bookingStatuses.includes(status)) return back("/admin/bookings", "Invalid status.");
  const meetingUrl = text(formData, "meeting_url");
  if (meetingUrl && !/^https:\/\//.test(meetingUrl)) {
    return back("/admin/bookings", "Meeting links must start with https://");
  }
  const { error } = await supabase
    .from("bookings")
    .update({
      status,
      meeting_url: meetingUrl || null,
      confirmed_at: status === "confirmed" ? new Date().toISOString() : null,
    })
    .eq("id", id);
  if (error) return back("/admin/bookings", error.message);
  revalidatePath("/admin/bookings");
  redirect("/admin/bookings?saved=1");
}

/* ───────────── Portfolio (editor) ───────────── */

export async function saveProject(formData: FormData) {
  const { supabase } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const path = id ? `/admin/projects/${id}` : "/admin/projects/new";
  const client = text(formData, "client");
  const title = text(formData, "title");
  const slug = slugify(text(formData, "slug") || client);
  if (!client || !title || !slug) return back(path, "Client, title and slug are required.");

  let cover = text(formData, "cover_image");
  try {
    const uploaded = await uploadImage(formData.get("cover_file") as File, "projects");
    if (uploaded) cover = uploaded;
  } catch (err) {
    return back(path, (err as Error).message);
  }

  const record = {
    slug,
    client,
    title,
    summary: text(formData, "summary"),
    categories: formData.getAll("categories").map(String),
    industry: text(formData, "industry") || null,
    services: list(formData, "services"),
    overview: text(formData, "overview") || null,
    deliverables: lines(formData, "deliverables"),
    results: text(formData, "results") || null,
    url: text(formData, "url") || null,
    cover_image: cover || null,
    year: Number(text(formData, "year")) || null,
    featured: formData.get("featured") === "on",
    sort_order: Number(text(formData, "sort_order")) || 100,
    published: formData.get("published") === "on",
  };
  const { data, error } = id
    ? await supabase.from("projects").update(record).eq("id", id).select("id").single()
    : await supabase.from("projects").insert(record).select("id").single();
  if (error) return back(path, error.message);
  updateTag("projects");
  redirect(`/admin/projects/${data.id}?saved=1`);
}

export async function deleteProject(formData: FormData) {
  const { supabase } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return back(`/admin/projects/${id}`, error.message);
  updateTag("projects");
  redirect("/admin/projects?deleted=1");
}

/* ───────────── Insights (editor) ───────────── */

export async function savePost(formData: FormData) {
  const { supabase } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const path = id ? `/admin/posts/${id}` : "/admin/posts/new";
  const title = text(formData, "title");
  const slug = slugify(text(formData, "slug") || title);
  if (!title || !slug) return back(path, "Title and slug are required.");

  let cover = text(formData, "cover_image");
  try {
    const uploaded = await uploadImage(formData.get("cover_file") as File, "posts");
    if (uploaded) cover = uploaded;
  } catch (err) {
    return back(path, (err as Error).message);
  }

  const status = formData.get("published") === "on" ? "published" : "draft";
  const existing = id
    ? await supabase.from("posts").select("published_at").eq("id", id).maybeSingle()
    : null;
  const record = {
    slug,
    title,
    excerpt: text(formData, "excerpt"),
    body: text(formData, "body"),
    category: text(formData, "category") || "Insights",
    tags: list(formData, "tags"),
    cover_image: cover || null,
    author_name: text(formData, "author_name") || "TamaTech",
    status,
    published_at:
      status === "published"
        ? ((existing?.data?.published_at as string | null) ?? new Date().toISOString())
        : null,
    seo_title: text(formData, "seo_title") || null,
    seo_description: text(formData, "seo_description") || null,
  };
  const { data, error } = id
    ? await supabase.from("posts").update(record).eq("id", id).select("id").single()
    : await supabase.from("posts").insert(record).select("id").single();
  if (error) return back(path, error.message);
  updateTag("posts");
  redirect(`/admin/posts/${data.id}?saved=1`);
}

export async function deletePost(formData: FormData) {
  const { supabase } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) return back(`/admin/posts/${id}`, error.message);
  updateTag("posts");
  redirect("/admin/posts?deleted=1");
}

/** Copy the starter articles that ship with the site into the database for editing. */
export async function importStarterPosts() {
  const { supabase } = await requireRole(["editor"]);
  const rows = seedPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    body: p.body,
    category: p.category,
    tags: p.tags,
    author_name: p.author,
    status: "published",
    published_at: new Date(`${p.publishedAt}T08:00:00+02:00`).toISOString(),
  }));
  const { error } = await supabase
    .from("posts")
    .upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
  if (error) return back("/admin/posts", error.message);
  updateTag("posts");
  redirect("/admin/posts?saved=1");
}

/* ───────────── Testimonials (editor) ───────────── */

export async function saveTestimonial(formData: FormData) {
  const { supabase, staff } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const path = id ? `/admin/testimonials/${id}` : "/admin/testimonials/new";
  const verified = formData.get("verified") === "on";
  const consent = formData.get("consent_to_publish") === "on";
  const published = formData.get("published") === "on";
  if (published && !(verified && consent)) {
    return back(path, "Only verified testimonials with the author's consent can be published.");
  }
  const previous = id
    ? await supabase
        .from("testimonials")
        .select("verified,verified_at,verified_by")
        .eq("id", id)
        .maybeSingle()
    : null;
  const wasVerified = Boolean(previous?.data?.verified);
  const record = {
    quote: text(formData, "quote"),
    author_name: text(formData, "author_name"),
    author_role: text(formData, "author_role") || null,
    company: text(formData, "company") || null,
    project_id: text(formData, "project_id") || null,
    verified,
    verified_by: verified ? (wasVerified ? previous?.data?.verified_by : staff.id) : null,
    verified_at: verified
      ? wasVerified
        ? previous?.data?.verified_at
        : new Date().toISOString()
      : null,
    consent_to_publish: consent,
    published,
  };
  if (record.quote.length < 10 || !record.author_name) {
    return back(path, "A quote (10+ characters) and the author's name are required.");
  }
  const { data, error } = id
    ? await supabase.from("testimonials").update(record).eq("id", id).select("id").single()
    : await supabase.from("testimonials").insert(record).select("id").single();
  if (error) return back(path, error.message);
  updateTag("testimonials");
  redirect(`/admin/testimonials/${data.id}?saved=1`);
}

export async function deleteTestimonial(formData: FormData) {
  const { supabase } = await requireRole(["editor"]);
  const id = text(formData, "id");
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) return back(`/admin/testimonials/${id}`, error.message);
  updateTag("testimonials");
  redirect("/admin/testimonials?deleted=1");
}

/* ───────────── Team (admin) ───────────── */

const staffRoles: StaffRole[] = ["admin", "editor", "sales"];

export async function inviteTeamMember(formData: FormData) {
  await requireRole(["admin"]);
  const admin = createAdminClient();
  if (!admin) return back("/admin/team", "Set SUPABASE_SERVICE_ROLE_KEY to invite team members.");
  const email = text(formData, "email").toLowerCase();
  const role = text(formData, "role") as StaffRole;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return back("/admin/team", "Enter a valid email.");
  if (!staffRoles.includes(role)) return back("/admin/team", "Choose a role.");

  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: `${site.url}/auth/callback?next=/admin/account`,
  });
  if (error || !data.user) return back("/admin/team", error?.message ?? "Invite failed.");
  const { error: roleError } = await admin
    .from("user_roles")
    .upsert({ user_id: data.user.id, role }, { onConflict: "user_id" });
  if (roleError) return back("/admin/team", roleError.message);
  revalidatePath("/admin/team");
  redirect("/admin/team?saved=1");
}

export async function setTeamRole(formData: FormData) {
  const { staff } = await requireRole(["admin"]);
  const admin = createAdminClient();
  if (!admin) return back("/admin/team", "Set SUPABASE_SERVICE_ROLE_KEY to manage the team.");
  const userId = text(formData, "user_id");
  const role = text(formData, "role");
  if (userId === staff.id) return back("/admin/team", "You can't change your own role.");
  if (role === "remove") {
    const { error } = await admin.from("user_roles").delete().eq("user_id", userId);
    if (error) return back("/admin/team", error.message);
  } else if (staffRoles.includes(role as StaffRole)) {
    const { error } = await admin.from("user_roles").update({ role }).eq("user_id", userId);
    if (error) return back("/admin/team", error.message);
  } else {
    return back("/admin/team", "Invalid role.");
  }
  revalidatePath("/admin/team");
  redirect("/admin/team?saved=1");
}
