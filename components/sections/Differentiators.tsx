import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { differentiators } from "@/lib/content";

export function Differentiators() {
  return (
    <section className="bg-paper">
      <div className="shell py-20 lg:py-28">
        {/* Dark layered panel */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-950 px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-dark">
                Why Optexia
              </p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                Most consultancies tell you what to do. We have actually done it.
              </h2>
              <p className="mt-5 max-w-sm text-pretty leading-relaxed text-white/65">
                Optexia was founded by operating executives from supply chains,
                packaging engineering, capital programs, enterprise technology, and
                restaurant management. Advice is only as good as the results it
                produces.
              </p>
              <Link href="/about" className="link-arrow mt-7 text-brand-400 hover:text-brand-300">
                Meet the partners
                <ArrowRight />
              </Link>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {differentiators.map((d, i) => (
                  <li key={d.title}>
                    <Reveal delay={(i % 2) * 70} className="h-full">
                      <div className="h-full bg-navy-950 p-7">
                        <span className="font-display text-sm font-semibold text-brand-400">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 font-display text-lg font-semibold text-white">
                          {d.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/60">{d.body}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
