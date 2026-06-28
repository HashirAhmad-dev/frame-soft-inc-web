"use client";

import { motion } from "framer-motion";
import { Sparkles, Globe, Box, Layers, Server, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import { services } from "@/lib/data";

// Map data-driven icon names to components (keeps lib/data serializable).
const icons: Record<string, LucideIcon> = {
  Sparkles,
  Globe,
  Box,
  Layers,
  Server,
};

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading
        eyebrow="What we do"
        title="Full-stack capabilities, one studio"
        subtitle="A Bento of services covering everything from immersive 3D to type-safe backends."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 md:grid-cols-3"
      >
        {services.map((s) => {
          const Icon = icons[s.icon] ?? Sparkles;
          return (
            <GlassCard key={s.id} className={`flex flex-col gap-4 ${s.span}`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-muted">{s.description}</p>
            </GlassCard>
          );
        })}
      </motion.div>
    </section>
  );
}
