"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { insights } from "@/lib/content";

export function InsightsPreview() {
  const track = useRef<HTMLDivElement>(null);

  const step = () => {
    const c = track.current?.querySelector(".ins-card") as HTMLElement | null;
    return c ? c.offsetWidth + 24 : 360;
  };
  const scroll = (dir: number) =>
    track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const atEnd = () => el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const next = () =>
      atEnd()
        ? el.scrollTo({ left: 0, behavior: "smooth" })
        : el.scrollBy({ left: step(), behavior: "smooth" });
    let timer = window.setInterval(next, 4000);
    const stop = () => window.clearInterval(timer);
    const start = () => (timer = window.setInterval(next, 4000));
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    return () => {
      stop();
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
    };
  }, []);

  return (
    <section className="bg-navy-950 text-white">
      <div className="shell py-20 lg:py-28">
        <div className="max-w-xl">
          <p className="eyebrow-dark">Insights</p>
          <h2 className="section-title mt-5 text-white">
            Sharp thinking on the operations that run your business
          </h2>
        </div>

        <div
          ref={track}
          className="ins-track mt-12 flex gap-6 overflow-x-auto scroll-smooth pb-4 [scroll-snap-type:x_mandatory]"
        >
          {insights.map((p, i) => (
            <article
              key={p.slug}
              className="ins-card ins-float group shrink-0 basis-[86%] snap-start overflow-hidden rounded-2xl border border-white/10 bg-navy-900 sm:basis-[47%] lg:basis-[31.5%]"
              style={{ animationDelay: `${-((i % 3) * 1.1)}s` }}
            >
              <Link href={p.href} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 1024px) 90vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-brand-400">{p.category}</span>
                    <span className="text-white/50">{p.meta}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-medium leading-snug text-white transition-colors group-hover:text-brand-400">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{p.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => scroll(-1)} className="carousel-btn-dark" aria-label="Previous">
            &lsaquo;
          </button>
          <button onClick={() => scroll(1)} className="carousel-btn-dark" aria-label="Next">
            &rsaquo;
          </button>
        </div>
      </div>
    </section>
  );
}
