import type { SVGProps } from "react";
import Image from "next/image";

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" width={18} height={18} aria-hidden="true" {...props}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function ChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" width={14} height={14} aria-hidden="true" {...props}>
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

export function Menu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" width={24} height={24} aria-hidden="true" {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function Close(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" width={24} height={24} aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/**
 * Optexia brand mark — the real logo "O", isolated to a transparent PNG.
 * `tone="dark"` uses the white-navy variant for dark backgrounds.
 * Source: public/optexia-mark.png (light) / public/optexia-mark-light.png (dark).
 */
export function Logomark({
  tone = "light",
  className = "h-9 w-auto",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Image
      src={tone === "dark" ? "/optexia-mark-light.png" : "/optexia-mark.png"}
      alt=""
      width={716}
      height={582}
      className={className}
      priority
    />
  );
}

export function Logo({
  tone = "light",
  tagline = false,
}: {
  tone?: "light" | "dark";
  tagline?: boolean;
}) {
  const subColor = tone === "dark" ? "text-teal-300" : "text-teal-600";
  const tagColor = tone === "dark" ? "text-white/55" : "text-ink-muted";
  return (
    <span className="inline-flex items-center gap-3">
      <Logomark tone={tone} className="h-10 w-auto" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-logo text-[1.85rem] font-bold leading-none tracking-tight ${
            tone === "dark" ? "logo-name-dark" : "logo-name"
          }`}
        >
          Optexia
        </span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] ${subColor}`}>
          Consulting Group
        </span>
        {tagline && (
          <span className={`mt-1 text-[10px] font-medium ${tagColor}`}>
            Optimizing Operations, Delivering Excellence.
          </span>
        )}
      </span>
    </span>
  );
}

// Animated isometric block field for the hero — the one rich "moment".
// A loose cluster of extruded cuboids (lit top, mid + dark side faces); each
// block bobs gently on its own phase. Honors prefers-reduced-motion via CSS.
type Blk = {
  top: string;
  left: string;
  right: string;
  topFill: string;
  leftFill: string;
  rightFill: string;
  delay: string;
  dur: string;
};

const BLOCKS: Blk[] = [
  // back tall — navy
  { top: "M300 70l55 32-55 32-55-32z", left: "M245 102l55 32v140l-55-32z", right: "M355 102l-55 32v140l55-32z", topFill: "url(#g-navy)", leftFill: "#1D3A66", rightFill: "#101F38", delay: "0s", dur: "5s" },
  // teal (right)
  { top: "M415 125l55 32-55 32-55-32z", left: "M360 157l55 32v85l-55-32z", right: "M470 157l-55 32v85l55-32z", topFill: "url(#g-teal)", leftFill: "#0F8A7E", rightFill: "#0C5F57", delay: "-1.6s", dur: "5.6s" },
  // green (left)
  { top: "M175 135l55 32-55 32-55-32z", left: "M120 167l55 32v100l-55-32z", right: "M230 167l-55 32v100l55-32z", topFill: "url(#g-green)", leftFill: "#6CA62F", rightFill: "#3F6418", delay: "-2.9s", dur: "5.2s" },
  // teal (center)
  { top: "M255 200l55 32-55 32-55-32z", left: "M200 232l55 32v120l-55-32z", right: "M310 232l-55 32v120l55-32z", topFill: "url(#g-teal)", leftFill: "#0F8A7E", rightFill: "#0C5F57", delay: "-0.8s", dur: "6s" },
  // green (far left, short)
  { top: "M95 215l55 32-55 32-55-32z", left: "M40 247l55 32v65l-55-32z", right: "M150 247l-55 32v65l55-32z", topFill: "url(#g-green)", leftFill: "#6CA62F", rightFill: "#3F6418", delay: "-3.6s", dur: "5.4s" },
  // navy (far right, short)
  { top: "M470 230l55 32-55 32-55-32z", left: "M415 262l55 32v60l-55-32z", right: "M525 262l-55 32v60l55-32z", topFill: "url(#g-navy)", leftFill: "#1D3A66", rightFill: "#101F38", delay: "-2.2s", dur: "5.8s" },
  // front focal — cream (lit)
  { top: "M360 250l55 32-55 32-55-32z", left: "M305 282l55 32v95l-55-32z", right: "M415 282l-55 32v95l55-32z", topFill: "url(#g-cream)", leftFill: "#CBD8B8", rightFill: "#AAB996", delay: "-1.1s", dur: "5s" },
];

export function HeroBlocks(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="20 50 560 395" fill="none" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="ob-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1CB3A2" stopOpacity="0.4" />
          <stop offset="0.6" stopColor="#159A8C" stopOpacity="0.12" />
          <stop offset="1" stopColor="#159A8C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4E79B8" /><stop offset="1" stopColor="#24456F" />
        </linearGradient>
        <linearGradient id="g-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#86E7DA" /><stop offset="1" stopColor="#1CB3A2" />
        </linearGradient>
        <linearGradient id="g-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFF2A0" /><stop offset="1" stopColor="#8FCB52" />
        </linearGradient>
        <linearGradient id="g-cream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#DFEAD0" />
        </linearGradient>
      </defs>

      <ellipse cx="300" cy="250" rx="240" ry="175" fill="url(#ob-glow)" />

      {BLOCKS.map((b, i) => (
        <g
          key={i}
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: `ob-bob ${b.dur} ease-in-out ${b.delay} infinite`,
          }}
        >
          <path d={b.top} fill={b.topFill} />
          <path d={b.left} fill={b.leftFill} />
          <path d={b.right} fill={b.rightFill} />
        </g>
      ))}
    </svg>
  );
}
