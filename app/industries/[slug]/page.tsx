import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DetailPageView } from "@/components/DetailPageView";
import { industryPages, findPage } from "@/lib/pages";

export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = findPage("industry", params.slug);
  return {
    title: page ? page.name : "Industry",
    description: page?.valueProp,
  };
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const page = findPage("industry", params.slug);
  if (!page) notFound();
  return <DetailPageView page={page} />;
}
