"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { testimonials } from "@/lib/content";

export function Testimonials() {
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
    let timer = window.setInterval(next, 5000);
    const stop = () => window.clearInterval(timer);
    const start = () => (timer = window.setInterval(next, 5000));
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    return () => {
      stop();
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
    };
  }, []);

  return (
    <section className="bg-paper-muted">
      <div className="shell py-20 lg:py-28">
        <p className="eyebrow">Client stories</p>
        <h2 className="section-title mt-5 max-w-2xl">What it&apos;s like to work with us</h2>

        <div
          ref={track}
          className="ins-track mt-12 flex gap-6 overflow-x-auto scroll-smooth pb-4 [scroll-snap-type:x_mandatory]"
        >
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="ins-card card-soft flex shrink-0 basis-[86%] snap-start flex-col justify-between rounded-2xl border border-line bg-paper-soft p-7 sm:basis-[47%] lg:basis-[31.5%]"
            >
              <blockquote className="text-pretty text-lg leading-relaxed text-ink">
                <span className="mr-1 font-display text-2xl leading-none text-teal-500">“</span>
                {t.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-ink-muted">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-xs text-ink-muted/70">
            Example testimonials shown — replace with your real client quotes.
          </p>
          <div className="flex gap-3">
            <button onClick={() => scroll(-1)} className="carousel-btn" aria-label="Previous">
              &lsaquo;
            </button>
            <button onClick={() => scroll(1)} className="carousel-btn" aria-label="Next">
              &rsaquo;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
