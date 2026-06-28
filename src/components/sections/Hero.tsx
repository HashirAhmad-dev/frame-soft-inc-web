"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { AGENCY } from "@/lib/data";

// The 3D canvas is heavy and browser-only — load it client-side, no SSR.
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      {/* 3D interactive background */}
      <div className="absolute inset-0 -z-10">
        <HeroCanvas />
      </div>
      {/* Vignette so text stays legible over the canvas */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-transparent to-background" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.span
          variants={fadeUp}
          className="glass mb-6 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-accent-2"
        >
          AI-Assisted Web Studio
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          We engineer interfaces{" "}
          <span className="text-gradient text-glow">from the future</span>.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-pretty text-base text-muted sm:text-lg"
        >
          {AGENCY.name} builds immersive, blazing-fast web platforms — fusing
          senior engineering with AI velocity to ship in weeks, not quarters.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton href="/contact">
            Start a project <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#work" variant="ghost">
            <Play className="h-4 w-4" /> See our work
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-muted"
      >
        Scroll
      </motion.div>
    </section>
  );
}
