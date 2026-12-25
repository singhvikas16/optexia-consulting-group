"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to a numeric value when scrolled into view.
 * Accepts display strings like "$2.5B+", "500+", "95%", "25+" and animates
 * only the numeric part, preserving the prefix/suffix.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(() => staticFallback(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parsed = parse(value);
    if (prefersReduced || !parsed) {
      setDisplay(value);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const { prefix, target, decimals, suffix } = parsed;
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
          const current = target * eased;
          setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function parse(value: string) {
  const m = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  return {
    prefix,
    target: parseFloat(num),
    decimals: num.includes(".") ? num.split(".")[1].length : 0,
    suffix,
  };
}

function staticFallback(value: string) {
  const parsed = parse(value);
  if (!parsed) return value;
  return `${parsed.prefix}${(0).toFixed(parsed.decimals)}${parsed.suffix}`;
}
