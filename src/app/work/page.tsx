import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import RevealGrid from "@/components/sections/RevealGrid";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Concept mockups across SaaS, commerce, fintech and AI.",
};

export default function WorkIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="Case studies"
        title="Mockups & concepts"
        subtitle="Each project explores a distinct design language. Note: all are non-functional mockups, not shipped products."
      />

      <RevealGrid className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <GlassCard key={p.id} className="group relative flex flex-col gap-3">
            <Link
              href={`/work/${p.slug}`}
              className="absolute inset-0 z-10"
              aria-label={`View ${p.title} mockup`}
            />
            <div className="flex items-center justify-between">
              <span className="glass rounded-full px-3 py-1 text-xs text-muted">
                {p.category}
              </span>
              <ArrowUpRight className="h-5 w-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
            </div>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-sm text-muted">{p.description}</p>
            <span className="text-xs font-medium text-accent-2">
              {p.morphism}
            </span>
          </GlassCard>
        ))}
      </RevealGrid>
    </div>
  );
}
