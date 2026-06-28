"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Enable an interactive neon glow + lift on hover. */
  interactive?: boolean;
}

/**
 * Frosted glass panel with a subtle border and optional hover glow.
 * Reveals on scroll via the shared `fadeUp` variant.
 */
export default function GlassCard({
  children,
  className = "",
  interactive = true,
}: GlassCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={
        interactive
          ? { y: -6, boxShadow: "0 20px 60px -20px var(--accent-glow)" }
          : undefined
      }
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className={`glass relative overflow-hidden rounded-3xl p-6 ${className}`}
    >
      {/* Top edge sheen */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      {children}
    </motion.div>
  );
}
