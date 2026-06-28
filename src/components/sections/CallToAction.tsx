"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="glass relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background:radial-gradient(40rem_20rem_at_50%_-20%,var(--accent-glow),transparent)]" />
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Have an idea? Let&apos;s make it{" "}
          <span className="text-gradient">unreal</span>.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Book a free scoping call and get a fixed-scope proposal within 48 hours.
        </p>
        <div className="mt-8 flex justify-center">
          <MagneticButton href="/contact">
            Start a project <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
