"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * Client wrapper that provides the staggered reveal context (initial /
 * whileInView) for child motion components — lets Server Components render
 * grids of `GlassCard`s without becoming client components themselves.
 */
export default function RevealGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={className}
    >
      {children}
    </motion.div>
  );
}
