import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives from Optexia on packaging, supply chain, operations, technology, and sustainability.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        crumb="Insights"
        eyebrow="Insights"
        title="Ideas worth acting on"
        lead="Field notes and frameworks from our operators — written to help you make a better decision this quarter, not just this year."
      />

      <section className="bg-paper">
        <div className="shell py-16 lg:py-24">
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <Link
                    href={p.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-soft transition-[transform,box-shadow] duration-200 ease-out-expo hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(8,19,38,0.4)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="(max-width: 1024px) 90vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-teal-600">{p.category}</span>
                        <span className="text-ink-muted">{p.meta}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-medium leading-snug text-ink transition-colors group-hover:text-teal-600">
                        {p.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                        {p.excerpt}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <div className="mt-16 overflow-hidden rounded-2xl border border-line bg-paper-muted p-8 sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="section-title">The Optexia Brief</h2>
                  <p className="mt-4 max-w-md text-ink-muted">
                    One sharp idea for operators, every other week. No fluff, no spam —
                    unsubscribe anytime.
                  </p>
                </div>
                <form className="flex flex-col gap-3 sm:flex-row" aria-label="Newsletter signup">
                  <label htmlFor="news-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    id="news-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="h-12 flex-1 rounded-[10px] border border-line bg-white px-5 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-teal-500 focus-visible:ring-2 focus-visible:ring-brand-500"
                  />
                  <button type="submit" className="btn-navy h-12 shrink-0">
                    Subscribe
                    <ArrowRight />
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
