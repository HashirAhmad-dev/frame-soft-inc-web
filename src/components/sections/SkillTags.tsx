"use client";

import { motion } from "framer-motion";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "React Three Fiber",
  "Supabase",
  "Postgres",
  "Edge Functions",
  "WebGL / GLSL",
  "Node.js",
  "AI Tooling",
];

export default function SkillTags() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {skills.map((skill, i) => (
        <motion.span
          key={skill}
          // Each tag bobs on its own loop for a lively "floating" feel.
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
          whileHover={{ scale: 1.08, color: "var(--accent-2)" }}
          className="glass cursor-default rounded-full px-4 py-2 text-sm text-muted"
        >
          {skill}
        </motion.span>
      ))}
    </div>
  );
}
