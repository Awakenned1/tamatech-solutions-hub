import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createSessionClient } from "@/lib/supabase/server";

type AppRole = "admin" | "editor" | "sales" | "client";
export type StaffRole = Exclude<AppRole, "client">;

export type Staff = { id: string; email: string; role: StaffRole | null };

/** The signed-in user and their staff role (null if they have no staff access yet). */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const supabase = await createSessionClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();
  const role = (data?.role as AppRole | undefined) ?? null;
  return { id: user.id, email: user.email ?? "", role: role && role !== "client" ? role : null };
});

export function hasRole(staff: Staff | null, allowed: StaffRole[]) {
  if (!staff?.role) return false;
  return staff.role === "admin" || allowed.includes(staff.role);
}

/** Use at the top of every admin page and Server Action. */
export async function requireRole(allowed: StaffRole[]) {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  if (!hasRole(staff, allowed)) redirect("/admin?denied=1");
  const supabase = (await createSessionClient())!;
  return { staff, supabase };
}

export const roleLabels: Record<StaffRole, string> = {
  admin: "Admin",
  editor: "Editor",
  sales: "Sales",
};
