import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import { projects } from "@/lib/data";
import MockupFrame from "@/components/mockups/MockupFrame";
import HalcyonMockup from "@/components/mockups/HalcyonMockup";
import VergeMockup from "@/components/mockups/VergeMockup";
import NorthwindMockup from "@/components/mockups/NorthwindMockup";
import AuralisMockup from "@/components/mockups/AuralisMockup";

// Map each project slug to its mockup component + fake URL.
const mockups: Record<string, { Component: ComponentType; url: string }> = {
  "halcyon-metrics": { Component: HalcyonMockup, url: "app.halcyonmetrics.io" },
  "verge-market": { Component: VergeMockup, url: "verge.market" },
  "northwind-pay": { Component: NorthwindMockup, url: "northwind.pay" },
  "auralis-ai": { Component: AuralisMockup, url: "auralis.ai" },
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Mockup not found" };
  return {
    title: `${project.title} — Mockup`,
    description: `${project.morphism} concept mockup for ${project.title} (${project.category}).`,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const mockup = mockups[slug];
  if (!project || !mockup) notFound();

  const { Component, url } = mockup;

  // Determine the next project for the footer nav.
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28">
      {/* Back link */}
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      {/* Header */}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-accent-2">
            <span>{project.category}</span>
            <span className="text-muted">·</span>
            <span>{project.morphism}</span>
          </div>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-2 max-w-xl text-muted">{project.description}</p>
        </div>
      </div>

      {/* Mockup disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/5 px-4 py-3 text-sm">
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p className="text-amber-100/80">
          <span className="font-semibold text-amber-300">Mockup only.</span> This
          is a non-functional design concept created to showcase a{" "}
          {project.morphism.toLowerCase()} visual direction. It does not
          represent the final build, real data, or shipped product.
        </p>
      </div>

      {/* The framed mockup */}
      <div className="mt-6">
        <MockupFrame url={url}>
          <Component />
        </MockupFrame>
      </div>

      {/* Next project */}
      <div className="mt-12 flex justify-end">
        <Link
          href={`/work/${next.slug}`}
          className="glass group inline-flex items-center gap-3 rounded-2xl px-5 py-4 transition-colors hover:border-white/25"
        >
          <span className="text-left">
            <span className="block text-xs text-muted">Next project</span>
            <span className="font-semibold">{next.title}</span>
          </span>
          <ArrowRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
        </Link>
      </div>
    </div>
  );
}
