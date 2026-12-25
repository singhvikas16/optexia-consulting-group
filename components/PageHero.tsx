import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumb,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumb: string;
}) {
  return (
    <section className="bg-navy-950 text-white">
      <div className="shell py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-white/50">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span className="mx-2 text-white/30">/</span>
          <span className="text-white/80">{crumb}</span>
        </nav>
        <p className="eyebrow-dark">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
