import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export function SectionIntro({
  eyebrow,
  title,
  description,
  linkHref,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow">
          {eyebrow}
        </p>
        <h2 className="section-title mt-5">{title}</h2>
        {description && (
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {linkHref && linkLabel && (
        <Link href={linkHref} className="link-arrow shrink-0">
          {linkLabel}
          <ArrowRight />
        </Link>
      )}
    </div>
  );
}
