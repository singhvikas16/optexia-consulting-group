import Link from "next/link";
import { ArrowRight, HeroBlocks } from "@/components/Icons";
import { company } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="shell relative grid grid-cols-1 items-center gap-10 pb-16 pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6">
          <p className="eyebrow-dark animate-fade-up" style={{ animationDelay: "0ms" }}>
            {company.tagline}
          </p>
          <h1
            className="mt-6 max-w-xl text-balance font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight animate-fade-up sm:text-[3.4rem] lg:text-[3.9rem]"
            style={{ animationDelay: "80ms" }}
          >
            Together we accelerate <span className="text-brand-400">success</span>
          </h1>
          <p
            className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/70 animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            {company.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <Link href="/contact" className="btn-brand">
              Work with us
              <ArrowRight />
            </Link>
            <Link href="/capabilities" className="btn-outline">
              Explore capabilities
            </Link>
          </div>

          {/* Honest proof — real stats, no logo wall */}
          <p className="mt-10 max-w-md text-sm leading-relaxed text-white/50 animate-fade-up" style={{ animationDelay: "320ms" }}>
            Operators who have delivered{" "}
            <span className="font-medium text-white/80">$2.5B+ in value</span> across
            500+ projects — in the plants, warehouses and restaurants, not from a deck.
          </p>
        </div>

        <div className="relative lg:col-span-6 animate-fade-up" style={{ animationDelay: "200ms" }}>
          <HeroBlocks className="mx-auto w-full max-w-md lg:max-w-xl" />
        </div>
      </div>
    </section>
  );
}
