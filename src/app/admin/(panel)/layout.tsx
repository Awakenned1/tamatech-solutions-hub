import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CalendarCheck,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Newspaper,
  UserRound,
  Users,
} from "lucide-react";
import logo from "@/assets/logo-light.webp";
import { getStaff, hasRole, roleLabels, type StaffRole } from "@/lib/auth/staff";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { signOut } from "./actions";

const nav: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: StaffRole[];
}[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, roles: ["sales", "editor"] },
  { href: "/admin/leads", label: "Leads", icon: Inbox, roles: ["sales"] },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, roles: ["sales"] },
  { href: "/admin/projects", label: "Portfolio", icon: FolderKanban, roles: ["editor"] },
  { href: "/admin/posts", label: "Insights", icon: Newspaper, roles: ["editor"] },
  {
    href: "/admin/testimonials",
    label: "Testimonials",
    icon: MessageSquareQuote,
    roles: ["editor"],
  },
  { href: "/admin/team", label: "Team", icon: Users, roles: ["admin"] },
];

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) {
    return <p className="p-10 text-sm">Supabase is not configured.</p>;
  }
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");

  if (!staff.role) {
    return (
      <main className="flex min-h-dvh items-center justify-center p-6">
        <div className="max-w-md rounded-2xl bg-white p-8 ring-1 ring-line">
          <h1 className="text-xl font-semibold">No access yet</h1>
          <p className="mt-2 text-sm text-muted">
            You&apos;re signed in as {staff.email}, but your account hasn&apos;t been given a staff
            role. Ask an administrator to add you on the Team page.
          </p>
          <form action={signOut} className="mt-6">
            <button className="text-sm font-medium text-azure">Sign out</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[15rem_1fr]">
      <aside className="flex flex-col bg-midnight text-white lg:sticky lg:top-0 lg:h-dvh">
        <div className="px-5 py-5">
          <Link href="/admin">
            <Image src={logo} alt="TamaTech" className="h-8 w-auto" />
          </Link>
        </div>
        <nav
          aria-label="Admin"
          className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible"
        >
          {nav
            .filter((item) => hasRole(staff, item.roles))
            .map(({ href, label, icon: IconC }) => (
              <Link
                key={href}
                href={href}
                className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
              >
                <IconC className="size-4" />
                {label}
              </Link>
            ))}
        </nav>
        <div className="hidden border-t border-white/10 p-4 text-xs lg:block">
          <Link
            href="/admin/account"
            className="flex items-center gap-2 text-white/70 hover:text-white"
          >
            <UserRound className="size-4" />
            <span className="truncate">{staff.email}</span>
          </Link>
          <p className="mt-1 pl-6 text-white/40">{roleLabels[staff.role]}</p>
          <div className="mt-3 flex items-center justify-between pl-6">
            <Link href="/" className="text-white/50 hover:text-white">
              View site
            </Link>
            <form action={signOut}>
              <button className="inline-flex items-center gap-1.5 text-white/50 hover:text-white">
                <LogOut className="size-3.5" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 sm:px-10">{children}</main>
    </div>
  );
}
