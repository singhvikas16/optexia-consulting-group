import type { ReactNode } from "react";
import { partners } from "@/lib/content";

// Imaginary logo marks for each example partner.
const GLYPHS: Record<string, ReactNode> = {
  Northpeak: <path d="M2 20l6-11 4 6 3-4 7 9z" />,
  Vantage: (
    <>
      <path d="M5 13l7-6 7 6" />
      <path d="M5 18l7-6 7 6" />
    </>
  ),
  "Helix Systems": (
    <>
      <circle cx="9.5" cy="12" r="5" />
      <circle cx="14.5" cy="12" r="5" />
    </>
  ),
  Meridian: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
    </>
  ),
  "Atlas Labs": (
    <>
      <circle cx="12" cy="12" r="2.3" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </>
  ),
  Brightline: (
    <>
      <path d="M4 19l6-7 4 3 6-9" />
      <circle cx="20" cy="6" r="1.4" />
    </>
  ),
};

function PartnerMark({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={26}
      height={26}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}

export function Partners() {
  const row = [...partners, ...partners]; // duplicated for a seamless loop

  return (
    <section className="bg-paper">
      <div className="shell py-16 lg:py-20">
        <div className="card-soft rounded-3xl border border-line bg-paper-soft px-6 py-10 sm:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-md">
              <p className="eyebrow">Alliances &amp; partners</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                We bring the right capability to every engagement
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              We work alongside leading technology and delivery partners — a wider bench
              when the work calls for it.
            </p>
          </div>

          <div className="marquee-mask partner-mq mt-10 overflow-hidden">
            <ul className="marquee-track flex w-max items-center gap-14 py-1">
              {row.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 whitespace-nowrap text-ink-muted/80 transition-colors hover:text-teal-600"
                >
                  <PartnerMark name={p} />
                  <span className="font-display text-base font-semibold">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-xs text-ink-muted/70">
            Example partners shown — replace with your real alliances.
          </p>
        </div>
      </div>
    </section>
  );
}
