import Link from "next/link";
import { capabilities, company, industries, utilityNav } from "@/lib/content";
import { ArrowRight, Logo } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="shell flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="max-w-xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              Let&apos;s turn your toughest operational challenge into your next advantage.
            </h2>
            <p className="mt-3 max-w-md text-sm text-white/60">
              Tell us what you&apos;re trying to achieve. We&apos;ll bring the operators, the
              evidence, and the plan to get you there.
            </p>
          </div>
          <Link href="/contact" className="btn-brand shrink-0">
            Work With Us
            <ArrowRight />
          </Link>
        </div>
      </div>

      {/* Link columns */}
      <div className="shell grid grid-cols-2 gap-8 py-14 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6">
          <Link href="/about" aria-label="Optexia — About us" className="inline-flex">
            <Logo tone="dark" tagline />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            {company.description}
          </p>
          <div className="mt-6 space-y-1 text-sm text-white/55">
            <p>{company.address}</p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-brand-400">
                {company.email}
              </a>
            </p>
            <p>{company.phone}</p>
            <p className="text-white/40">{company.hours}</p>
          </div>
        </div>

        <FooterCol title="Capabilities" links={capabilities.slice(0, 6).map((c) => ({ label: c.title, href: c.href }))} />
        <FooterCol title="Industries" links={industries.slice(0, 6).map((i) => ({ label: i.title, href: i.href }))} />
        <FooterCol
          title="Company"
          links={[
            { label: "About", href: "/about" },
            { label: "Insights", href: "/insights" },
            ...utilityNav.map((u) => ({ label: u.label, href: u.href })),
          ]}
        />
      </div>

      {/* Base row */}
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-white">Privacy</Link>
            <Link href="/contact" className="hover:text-white">Legal</Link>
            <Link href="/contact" className="hover:text-white">Terms of Use</Link>
            <Link href="/contact" className="hover:text-white">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="col-span-1 md:col-span-2">
      <h3 className="text-sm font-medium text-brand-400">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
