"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects that ship and convert"
        subtitle="A snapshot of recent builds across SaaS, fintech, commerce and AI."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid auto-rows-[14rem] grid-cols-1 gap-4 md:grid-cols-3"
      >
        {projects.map((p) => (
          <GlassCard
            key={p.id}
            className={`group flex flex-col justify-between ${p.span}`}
          >
            {/* Accent glow blob */}
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
              style={{
                background:
                  p.accent === "violet" ? "var(--accent)" : "var(--accent-2)",
              }}
            />
            {/* Make the whole card a link to the mockup case study */}
            <Link
              href={`/work/${p.slug}`}
              className="absolute inset-0 z-10"
              aria-label={`View ${p.title} mockup`}
            />
            <div className="flex items-start justify-between">
              <span className="glass rounded-full px-3 py-1 text-xs text-muted">
                {p.category}
              </span>
              <ArrowUpRight className="h-5 w-5 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
              <span className="mt-3 inline-block text-xs font-medium text-accent-2">
                {p.morphism} · View mockup →
              </span>
            </div>
          </GlassCard>
        ))}
      </motion.div>
    </section>
  );
}
