import type { Metadata } from "next";
import { Zap, Rocket, ShieldCheck, GitBranch } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import SkillTags from "@/components/sections/SkillTags";
import RevealGrid from "@/components/sections/RevealGrid";
import { AGENCY } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "How we ship modern products at AI speed.",
};

const capabilities = [
  {
    icon: Zap,
    title: "AI-Assisted Velocity",
    body: "We pair senior engineers with AI copilots to eliminate boilerplate and ship features 3x faster — quality reviewed by humans, every time.",
    span: "md:col-span-2",
  },
  {
    icon: Rocket,
    title: "Modern Stacks Only",
    body: "Edge-rendered Next.js, type-safe end to end.",
    span: "md:col-span-1",
  },
  {
    icon: ShieldCheck,
    title: "Production-Grade",
    body: "Tested, observable, secure by default.",
    span: "md:col-span-1",
  },
  {
    icon: GitBranch,
    title: "We Embed With You",
    body: "We work inside your repos and conventions, contributing like an in-house team from day one.",
    span: "md:col-span-2",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="About"
        title="A studio built for the AI era"
        subtitle={`${AGENCY.name} blends senior craftsmanship with AI-accelerated workflows to deliver premium products at startup speed.`}
      />

      <RevealGrid className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        {capabilities.map((c) => (
          <GlassCard key={c.title} className={`flex flex-col gap-4 ${c.span}`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <c.icon className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <p className="text-sm text-muted">{c.body}</p>
          </GlassCard>
        ))}
      </RevealGrid>

      <div className="mt-20 text-center">
        <h3 className="text-lg font-semibold text-muted">Our toolbox</h3>
        <SkillTags />
      </div>
    </div>
  );
}
