import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import { Reveal } from "./Reveal";
import { insights, leadership, company } from "@/lib/content";
import type { DetailPage } from "@/lib/pages";

export function DetailPageView({ page }: { page: DetailPage }) {
  const posts = page.insights
    .map((i) => insights[i])
    .filter((p): p is (typeof insights)[number] => Boolean(p));
  const experts = page.experts
    .map((n) => leadership.find((l) => l.name === n))
    .filter((e): e is (typeof leadership)[number] => Boolean(e));
  const label = page.kind === "industry" ? "Industry" : "Capability";
  const indexHref = page.kind === "industry" ? "/industries" : "/capabilities";

  return (
    <>
      {/* Hero banner */}
      <section className="relative bg-navy-950 text-white">
        <div className="relative h-[44vh] min-h-[360px] w-full overflow-hidden">
          <Image
            src={page.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-900/30" />
          <div className="shell relative flex h-full flex-col justify-end pb-10">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/60">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-white/30">/</span>
              <Link href={indexHref} className="hover:text-white">
                {page.kind === "industry" ? "Industries" : "Capabilities"}
              </Link>
              <span className="mx-2 text-white/30">/</span>
              <span className="text-white/85">{page.name}</span>
            </nav>
            <p className="eyebrow-dark">{label}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {page.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Value prop + challenge */}
      <section className="bg-paper">
        <div className="shell grid grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
              {page.valueProp}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-pretty text-lg leading-relaxed text-ink-muted">{page.intro}</p>
            <Link href="/contact" className="link-arrow mt-7">
              Talk to this team
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 text-white">
        <div className="shell grid grid-cols-1 gap-8 py-14 sm:grid-cols-3 lg:py-16">
          {page.stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-semibold tracking-tight text-brand-400 tabular-nums sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 max-w-xs text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest thinking */}
      {posts.length > 0 && (
        <section className="bg-paper">
          <div className="shell py-16 lg:py-24">
            <p className="eyebrow">Latest thinking</p>
            <h2 className="section-title mt-5">Our insights on {page.name.toLowerCase()}</h2>
            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <li key={p.title}>
                  <Link
                    href={p.href}
                    className="card-soft group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-soft transition-[transform,box-shadow] duration-200 ease-out-expo hover:-translate-y-1 hover:shadow-[0_22px_48px_-24px_rgba(8,19,38,0.38)]"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 768px) 90vw, 45vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-teal-600">{p.category}</span>
                        <span className="text-ink-muted">{p.meta}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-medium leading-snug text-ink transition-colors group-hover:text-teal-600">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.excerpt}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Our experts */}
      {experts.length > 0 && (
        <section className="bg-paper-muted">
          <div className="shell py-16 lg:py-24">
            <p className="eyebrow">Our experts</p>
            <h2 className="section-title mt-5">Meet the team behind {page.name.toLowerCase()}</h2>
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.map((e) => (
                <li key={e.name}>
                  <Reveal>
                    <Link
                      href="/about#experts"
                      className="card-soft flex h-full items-start gap-4 rounded-2xl border border-line bg-paper-soft p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-teal-500/50 hover:shadow-[0_18px_40px_-20px_rgba(8,19,38,0.35)]"
                    >
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-semibold text-brand-400">
                        {e.initials}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium text-ink">{e.name}</h3>
                        <p className="text-sm text-teal-600">{e.role}</p>
                        <p className="mt-0.5 text-sm text-ink-muted">{e.focus}</p>
                        <p className="mt-2 text-xs text-ink-muted/80">Mississauga, ON</p>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* The attached CTA section */}
      <section className="bg-paper">
        <div className="shell pb-16 pt-16 lg:pb-24 lg:pt-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-16 text-center sm:px-10 lg:py-20">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to move from insight to action?
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/65">
              Tell us about your challenge and we&apos;ll connect you with the right team
              within one business day.
            </p>
            <Link href="/contact" className="btn-brand mx-auto mt-8 inline-flex">
              Start the conversation
              <ArrowRight />
            </Link>
            <p className="mt-6 text-xs text-white/40">{company.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
