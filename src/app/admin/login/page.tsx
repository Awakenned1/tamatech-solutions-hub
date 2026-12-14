import type { Metadata } from "next";
import Image from "next/image";
import logo from "@/assets/logo.webp";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  const { next } = await searchParams;
  return (
    <main className="flex min-h-dvh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-line">
        <Image src={logo} alt="TamaTech Business Solutions" className="h-10 w-auto" priority />
        <h1 className="mt-8 text-2xl font-semibold">Staff sign in</h1>
        <p className="mt-1 text-sm text-muted">Manage leads, bookings and website content.</p>
        <div className="mt-8">
          {isSupabaseConfigured ? (
            <LoginForm next={typeof next === "string" ? next : undefined} />
          ) : (
            <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              Supabase environment variables are not set, so admin sign-in is unavailable.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
