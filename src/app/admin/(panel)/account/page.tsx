import { AdminField, AdminHeader, Card, Notice, adminInput } from "@/components/admin/ui";
import { getStaff } from "@/lib/auth/staff";
import { updatePassword } from "../actions";

export default async function AccountPage({ searchParams }: PageProps<"/admin/account">) {
  const staff = await getStaff();
  const sp = await searchParams;
  return (
    <>
      <AdminHeader title="Your account" description={staff?.email} />
      <Notice searchParams={sp} />
      <Card className="mt-6 max-w-md">
        <h2 className="font-semibold">Set a new password</h2>
        <form action={updatePassword} className="mt-4 space-y-4">
          <AdminField label="New password" hint="At least 12 characters.">
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              className={adminInput}
            />
          </AdminField>
          <AdminField label="Confirm password">
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              className={adminInput}
            />
          </AdminField>
          <button className="h-10 w-full rounded-full bg-azure text-sm font-medium text-white hover:bg-azure-600">
            Update password
          </button>
        </form>
      </Card>
    </>
  );
}
