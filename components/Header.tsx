"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  mainNav,
  utilityNav,
  companyNav,
  industries,
  capabilities,
  type MenuItem,
} from "@/lib/content";
import { ArrowRight, ChevronDown, Close, Logo, Menu } from "./Icons";

type MegaConfig = {
  items: MenuItem[];
  href: string;
  blurb: string;
  featured: { category: string; title: string; href: string };
};

const MEGA: Record<string, MegaConfig> = {
  industries: {
    items: industries,
    href: "/industries",
    blurb: "Deep sector experience where operations, packaging, and supply chains decide the outcome.",
    featured: {
      category: "Featured insight",
      title: "The future of supply chain resilience",
      href: "/insights",
    },
  },
  capabilities: {
    items: capabilities,
    href: "/capabilities",
    blurb: "End-to-end services, from design and sourcing to hands-on delivery on the floor.",
    featured: {
      category: "Featured insight",
      title: "Sustainable packaging innovation",
      href: "/insights",
    },
  },
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMega(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper-soft/95 backdrop-blur transition-shadow duration-300 ${
        scrolled || openMega ? "border-line shadow-[0_8px_30px_-18px_rgba(8,19,38,0.4)]" : "border-transparent"
      }`}
      onMouseLeave={scheduleClose}
    >
      {/* Utility row */}
      <div className="hidden border-b border-line/70 lg:block">
        <div className="shell flex h-9 items-center justify-end gap-6">
          {utilityNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-ink-muted transition-colors hover:text-teal-600"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Main bar */}
      <div className="shell flex h-16 items-center justify-between lg:h-[76px]">
        <Link href="/about" aria-label="Optexia — About us" className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav className="hidden items-stretch gap-1 lg:flex" aria-label="Primary">
          {mainNav.map((link) => {
            const isMega = Boolean(link.mega);
            const active = openMega === link.mega;

            // Company — a simple hover dropdown (not a full-width mega)
            if (link.dropdown) {
              return (
                <div
                  key={link.label}
                  className="group/co relative flex items-stretch"
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenMega(null);
                  }}
                >
                  <Link
                    href={link.href}
                    className="relative flex items-center gap-1.5 px-4 text-[0.95rem] font-medium text-navy-800 transition-colors hover:text-teal-600"
                  >
                    {link.label}
                    <ChevronDown className="transition-transform duration-200 group-hover/co:rotate-180" />
                    <span className="absolute inset-x-3 -bottom-px h-0.5 scale-x-0 bg-brand-500 transition-transform duration-200 group-hover/co:scale-x-100" />
                  </Link>
                  <div className="invisible absolute left-0 top-full w-60 -translate-y-1.5 rounded-b-xl border-t-[3px] border-brand-500 bg-navy-950 p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover/co:visible group-hover/co:translate-y-0 group-hover/co:opacity-100">
                    {companyNav.map((c) => (
                      <Link
                        key={c.label}
                        href={c.href}
                        className="block rounded-lg px-4 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-brand-400"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={link.label}
                className="flex items-stretch"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenMega(isMega ? link.mega! : null);
                }}
              >
                <Link
                  href={link.href}
                  aria-expanded={isMega ? active : undefined}
                  aria-haspopup={isMega ? "true" : undefined}
                  className={`relative flex items-center gap-1.5 px-4 text-[0.95rem] font-medium transition-colors ${
                    active ? "text-teal-600" : "text-navy-800 hover:text-teal-600"
                  }`}
                >
                  {link.label}
                  {isMega && (
                    <ChevronDown className={`transition-transform duration-200 ${active ? "rotate-180" : ""}`} />
                  )}
                  <span
                    className={`absolute inset-x-3 -bottom-px h-0.5 bg-brand-500 transition-transform duration-200 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-brand hidden sm:inline-flex">
            Contact Us
            <ArrowRight />
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy-800 transition-colors hover:bg-navy-900/5 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </div>

      {/* Mega-menu panel (dark, Deloitte-style) */}
      {openMega && MEGA[openMega] && (
        <div
          className="absolute inset-x-0 top-full hidden border-t-[3px] border-brand-500 bg-navy-950 shadow-2xl lg:block animate-menu-in"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="shell grid grid-cols-12 gap-8 py-10">
            <div className="col-span-3 border-r border-white/10 pr-8">
              <p className="eyebrow-dark">
                {openMega === "industries" ? "Industries" : "Capabilities"}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {MEGA[openMega].blurb}
              </p>
              <Link href={MEGA[openMega].href} className="link-arrow mt-6 text-brand-400 hover:text-brand-300">
                View all
                <ArrowRight />
              </Link>
            </div>

            <ul className="col-span-5 grid grid-cols-2 gap-x-8 gap-y-5">
              {MEGA[openMega].items.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} onClick={() => setOpenMega(null)} className="group block">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-brand-400">
                      {item.title}
                      <ArrowRight className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-white/55">
                      {item.blurb}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Featured card (Deloitte-style) */}
            <div className="col-span-4">
              <Link
                href={MEGA[openMega].featured.href}
                onClick={() => setOpenMega(null)}
                className="group flex h-full flex-col justify-end rounded-xl border border-white/10 bg-navy-900 p-6 transition-colors hover:border-brand-500/40"
              >
                <span className="text-sm font-medium text-brand-400">
                  {MEGA[openMega].featured.category}
                </span>
                <p className="mt-3 font-display text-lg font-medium leading-snug text-white">
                  {MEGA[openMega].featured.title}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400">
                  Read more
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [section, setSection] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-navy-950 lg:hidden">
      <div className="shell flex h-16 items-center justify-between">
        <Logo tone="dark" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
        >
          <Close />
        </button>
      </div>

      <nav className="shell pb-10 pt-4" aria-label="Mobile">
        <ul className="divide-y divide-white/10">
          {mainNav.map((link) => {
            const sub = link.mega
              ? MEGA[link.mega].items.map((x) => ({ label: x.title, href: x.href }))
              : link.dropdown
                ? companyNav
                : null;
            const open = section === link.label;
            return (
              <li key={link.label} className="py-1">
                {sub ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-left font-display text-xl font-semibold text-white"
                      aria-expanded={open}
                      onClick={() => setSection(open ? null : link.label)}
                    >
                      {link.label}
                      <ChevronDown width={18} height={18} className={`transition-transform ${open ? "rotate-180 text-brand-400" : ""}`} />
                    </button>
                    {open && (
                      <ul className="space-y-1 pb-3 pl-1">
                        {sub.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href} onClick={onClose} className="block rounded-lg px-3 py-2.5 text-sm text-white/75 hover:bg-white/5 hover:text-brand-400">
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={link.href} onClick={onClose} className="block py-3 font-display text-xl font-semibold text-white hover:text-brand-400">
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col gap-3">
          <Link href="/contact" onClick={onClose} className="btn-brand w-full">
            Contact Us
            <ArrowRight />
          </Link>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-4">
            {utilityNav.map((item) => (
              <Link key={item.label} href={item.href} onClick={onClose} className="text-sm text-white/55 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
