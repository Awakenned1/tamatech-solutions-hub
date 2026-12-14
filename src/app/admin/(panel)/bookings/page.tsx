import { formatBookingDate } from "@/lib/booking";
import {
  AdminHeader,
  Empty,
  Notice,
  StatusPill,
  adminInput,
  dateTime,
} from "@/components/admin/ui";
import { requireRole } from "@/lib/auth/staff";
import { updateBooking } from "../actions";

export default async function BookingsPage({ searchParams }: PageProps<"/admin/bookings">) {
  const { supabase } = await requireRole(["sales"]);
  const sp = await searchParams;
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <>
      <AdminHeader
        title="Consultation bookings"
        description="Visitors request a slot; confirm the time with them by email, then mark it confirmed here."
      />
      <Notice searchParams={sp} />
      {error && <p className="mt-6 text-sm text-red-600">{error.message}</p>}
      {!bookings?.length && !error && <Empty>No consultation requests yet.</Empty>}
      <ul className="mt-6 space-y-4">
        {bookings?.map((b) => (
          <li key={b.id} className="rounded-2xl bg-white p-6 ring-1 ring-line">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {b.name}{" "}
                  {b.company && <span className="font-normal text-muted">· {b.company}</span>}
                </p>
                <p className="mt-1 text-sm text-muted">
                  <a href={`mailto:${b.email}`} className="text-azure">
                    {b.email}
                  </a>
                  {b.phone && <> · {b.phone}</>}
                </p>
                <p className="mt-3 text-sm">{b.topic}</p>
                {b.notes && (
                  <p className="mt-2 text-sm whitespace-pre-wrap text-muted">{b.notes}</p>
                )}
              </div>
              <div className="text-right text-sm">
                <StatusPill status={b.status} />
                <p className="mt-2 font-medium">
                  {b.preferred_date ? formatBookingDate(b.preferred_date) : "No date"}{" "}
                  {b.preferred_time ?? ""}
                </p>
                <p className="text-xs text-muted">
                  {String(b.meeting_format).replace("_", " ")} · requested {dateTime(b.created_at)}
                </p>
              </div>
            </div>
            <form
              action={updateBooking}
              className="mt-5 flex flex-wrap items-end gap-3 border-t border-line pt-5"
            >
              <input type="hidden" name="id" value={b.id} />
              <label className="text-xs font-medium">
                Status
                <select name="status" defaultValue={b.status} className={adminInput}>
                  {["requested", "confirmed", "completed", "cancelled"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="min-w-64 flex-1 text-xs font-medium">
                Meeting link
                <input
                  name="meeting_url"
                  type="url"
                  defaultValue={b.meeting_url ?? ""}
                  placeholder="https://"
                  className={adminInput}
                />
              </label>
              <button className="h-9 rounded-full bg-azure px-5 text-sm font-medium text-white hover:bg-azure-600">
                Update
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
