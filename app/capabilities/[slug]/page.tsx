import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DetailPageView } from "@/components/DetailPageView";
import { capabilityPages, findPage } from "@/lib/pages";

export function generateStaticParams() {
  return capabilityPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = findPage("capability", params.slug);
  return {
    title: page ? page.name : "Capability",
    description: page?.valueProp,
  };
}

export default function CapabilityDetailPage({ params }: { params: { slug: string } }) {
  const page = findPage("capability", params.slug);
  if (!page) notFound();
  return <DetailPageView page={page} />;
}
