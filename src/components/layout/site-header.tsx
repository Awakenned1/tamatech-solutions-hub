"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/content/services";
import { mainNav, primaryCta } from "@/content/site";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef("");
  const panelId = useId();

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-200",
      active ? "bg-navy-900 text-white" : "text-ink/65 hover:bg-surface hover:text-navy-900",
    );

  const mobileLinkClass = (active: boolean) =>
    cn(
      "block rounded-xl px-4 py-3 font-medium transition-colors",
      active ? "bg-navy-900 text-white" : "text-ink/80 hover:bg-surface",
    );

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    // Keep the header background solid: a backdrop-filter would make the header the containing
    // block for the fixed mobile panel and collapse it to the header's height.
    <header className="sticky top-0 z-50 border-b border-line bg-white shadow-[0_1px_2px_rgb(5_25_58/0.05)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:h-20 sm:px-8">
        <Logo variant="dark" size="lg" priority />

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          <Link
            href="/"
            className={linkClass(isActive("/"))}
            aria-current={isActive("/") ? "page" : undefined}
          >
            Home
          </Link>
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={cn(linkClass(isActive("/services")), "inline-flex items-center gap-1")}
              aria-expanded={servicesOpen}
              aria-controls={panelId}
              onPointerDown={(e) => (pointerType.current = e.pointerType)}
              onClick={() => {
                // A mouse has already opened the menu on hover, so a click shouldn't close it.
                if (pointerType.current === "mouse") setServicesOpen(true);
                else setServicesOpen((v) => !v);
                pointerType.current = "";
              }}
            >
              Services
              <ChevronDown
                aria-hidden="true"
                className={cn("size-4 transition-transform", servicesOpen && "rotate-180")}
              />
            </button>
            <div
              id={panelId}
              hidden={!servicesOpen}
              className="absolute top-full left-1/2 w-[38rem] -translate-x-1/2 pt-3"
            >
              <div className="rounded-2xl border border-line bg-white p-3 text-ink shadow-[0_30px_80px_-30px_rgb(5_25_58/0.45)]">
                <ul className="grid grid-cols-2 gap-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={closeAll}
                        className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
                      >
                        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-azure-50 text-azure">
                          <Icon name={s.icon} className="size-[1.125rem]" />
                        </span>
                        <span>
                          <span className="block font-display text-sm font-semibold">{s.name}</span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                            {s.summary}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="flex h-full flex-col justify-center rounded-xl bg-navy-900 p-4 text-white transition-colors hover:bg-navy-800"
                    >
                      <span className="font-display text-sm font-semibold">All services →</span>
                      <span className="mt-1 text-xs text-white/65">
                        Combine them in an integrated package.
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass(isActive(item.href))}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={primaryCta.href}
            className={buttonClass("primary", "md", "hidden px-6 sm:inline-flex")}
          >
            {primaryCta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink/70 transition-colors hover:bg-surface xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto border-t border-line bg-white sm:top-20 xl:hidden"
      >
        <nav
          aria-label="Mobile"
          className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-8"
        >
          <Link
            href="/"
            onClick={closeAll}
            className={mobileLinkClass(isActive("/"))}
            aria-current={isActive("/") ? "page" : undefined}
          >
            Home
          </Link>
          <p className="px-4 pt-4 pb-1 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
            Services
          </p>
          <ul className="mb-2 border-b border-line pb-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  onClick={closeAll}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-ink/80 hover:bg-surface"
                  aria-current={isActive(`/services/${s.slug}`) ? "page" : undefined}
                >
                  <Icon name={s.icon} className="size-4 text-azure" />
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeAll}
              className={mobileLinkClass(isActive(item.href))}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={primaryCta.href}
            onClick={closeAll}
            className={buttonClass("primary", "lg", "mt-6 w-full")}
          >
            {primaryCta.label} →
          </Link>
        </nav>
      </div>
    </header>
  );
}
