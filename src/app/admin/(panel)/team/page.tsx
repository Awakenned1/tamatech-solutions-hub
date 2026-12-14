import { AdminField, AdminHeader, Card, Notice, Table, adminInput } from "@/components/admin/ui";
import { requireRole, roleLabels, type StaffRole } from "@/lib/auth/staff";
import { createAdminClient } from "@/lib/supabase/admin";
import { inviteTeamMember, setTeamRole } from "../actions";

export default async function TeamPage({ searchParams }: PageProps<"/admin/team">) {
  const { staff } = await requireRole(["admin"]);
  const sp = await searchParams;
  const admin = createAdminClient();

  let members: { id: string; email: string; role: string }[] = [];
  if (admin) {
    const [{ data: roles }, { data: users }] = await Promise.all([
      admin.from("user_roles").select("user_id,role"),
      admin.auth.admin.listUsers({ perPage: 200 }),
    ]);
    const emails = new Map(users?.users.map((u) => [u.id, u.email ?? ""]) ?? []);
    members = (roles ?? []).map((r) => ({
      id: r.user_id,
      email: emails.get(r.user_id) ?? r.user_id,
      role: r.role,
    }));
  }

  return (
    <>
      <AdminHeader
        title="Team"
        description="Admins manage everything. Editors manage content. Sales manage leads and bookings."
      />
      <Notice searchParams={sp} />
      {!admin && (
        <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Set SUPABASE_SERVICE_ROLE_KEY on the server to manage the team from here.
        </p>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Table head={["Email", "Role", ""]}>
            {members.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3">
                  {m.email}
                  {m.id === staff.id && <span className="ml-2 text-xs text-muted">(you)</span>}
                </td>
                <td className="px-4 py-3">{roleLabels[m.role as StaffRole] ?? m.role}</td>
                <td className="px-4 py-3 text-right">
                  {m.id !== staff.id && (
                    <form action={setTeamRole} className="inline-flex items-center gap-2">
                      <input type="hidden" name="user_id" value={m.id} />
                      <select
                        name="role"
                        defaultValue={m.role}
                        className="rounded-md border border-line px-2 py-1 text-xs"
                      >
                        <option value="admin">Admin</option>
                        <option value="editor">Editor</option>
                        <option value="sales">Sales</option>
                        <option value="remove">Remove access</option>
                      </select>
                      <button className="text-xs font-medium text-azure">Apply</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        </div>
        <Card>
          <h2 className="font-semibold">Invite a team member</h2>
          <p className="mt-1 text-xs text-muted">They&apos;ll get an email to set a password.</p>
          <form action={inviteTeamMember} className="mt-4 space-y-4">
            <AdminField label="Email">
              <input name="email" type="email" required className={adminInput} />
            </AdminField>
            <AdminField label="Role">
              <select name="role" defaultValue="sales" className={adminInput}>
                <option value="sales">Sales</option>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
            </AdminField>
            <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
              Send invite
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}
