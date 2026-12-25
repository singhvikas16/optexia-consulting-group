import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@/components/Icons";
import { insights } from "@/lib/content";

export function generateStaticParams() {
  return insights.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = insights.find((i) => i.slug === params.slug);
  return { title: post ? post.title : "Insight", description: post?.excerpt };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const post = insights.find((i) => i.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      {/* Hero banner */}
      <section className="relative bg-navy-950 text-white">
        <div className="relative h-[46vh] min-h-[380px] w-full overflow-hidden">
          <Image src={post.image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-900/30" />
          <div className="shell relative flex h-full flex-col justify-end pb-10">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/60">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2 text-white/30">/</span>
              <Link href="/insights" className="hover:text-white">
                Insights
              </Link>
            </nav>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-medium text-brand-400">{post.category}</span>
              <span className="text-white/50">{post.meta}</span>
            </div>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-paper">
        <div className="shell py-16 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="text-xl leading-relaxed text-ink">{post.excerpt}</p>
            <div className="mt-6 space-y-5 leading-relaxed text-ink-muted">
              <p>
                Across our engagements we see the same pattern: the opportunity is rarely
                a single silver bullet, but a chain of small, compounding decisions across
                design, sourcing, and operations. The teams that win treat each link as a
                lever rather than a cost to be minimized in isolation.
              </p>
              <p>
                In practice that means getting the data honest first, pressure-testing where
                value actually hides, and then sequencing the changes so the fastest-payback
                moves fund the harder, structural ones. We stay on the ground through
                delivery, because a recommendation that never ships creates no value.
              </p>
              <p>
                The result is change that holds — lower cost and risk, faster cycles, and a
                team that is more capable after the engagement than before it.
              </p>
            </div>
            <div className="mt-10 rounded-xl border border-line bg-paper-muted p-5 text-sm text-ink-muted">
              Placeholder article body — replace with the full piece.
            </div>
            <Link href="/contact" className="btn-brand mt-8 inline-flex">
              Talk to our team
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
