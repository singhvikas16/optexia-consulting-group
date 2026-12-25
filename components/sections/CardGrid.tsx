import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import type { MenuItem } from "@/lib/content";

export function CardGrid({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % 4) * 60}>
            <Link
              href={item.href}
              className="group flex h-full min-h-[172px] flex-col justify-between bg-paper-soft p-6 transition-colors duration-200 hover:bg-white"
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-semibold text-teal-600/70"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-6">
                <h3 className="font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-teal-600">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-snug text-ink-muted">
                  {item.blurb}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 opacity-0 transition-all duration-200 group-hover:opacity-100">
                  Learn more
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
