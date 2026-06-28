// Static/mock content. In production the dynamic collections (threads,
// reviews) come from Supabase; these arrays act as seed + fallback data.
import type {
  Faq,
  ForumCategory,
  ForumThread,
  Project,
  Review,
  Service,
} from "./types";

export const AGENCY = {
  name: "FrameSoft Inc.",
  tagline: "We engineer interfaces from the future.",
  email: "hello@framesoft.inc",
} as const;

// NOTE: these are fictional sample projects created for this portfolio
// scaffold — names are invented and not real products.
export const projects: Project[] = [
  {
    id: "p1",
    slug: "halcyon-metrics",
    title: "Halcyon Metrics",
    category: "SaaS Platform",
    description:
      "Real-time data platform with a 3D telemetry globe and sub-100ms dashboards.",
    span: "md:col-span-2 md:row-span-2",
    accent: "violet",
    morphism: "Glassmorphism",
  },
  {
    id: "p2",
    slug: "verge-market",
    title: "Verge Market",
    category: "E-commerce",
    description: "Headless storefront converting 38% above industry benchmark.",
    span: "md:col-span-1",
    accent: "cyan",
    morphism: "Claymorphism",
  },
  {
    id: "p3",
    slug: "northwind-pay",
    title: "Northwind Pay",
    category: "Fintech",
    description: "Secure neobank app shipped in 6 weeks.",
    span: "md:col-span-1",
    accent: "violet",
    morphism: "Neumorphism",
  },
  {
    id: "p4",
    slug: "auralis-ai",
    title: "Auralis AI",
    category: "AI Product",
    description: "Conversational assistant with streaming UI and tool use.",
    span: "md:col-span-2",
    accent: "cyan",
    morphism: "Aurora / Brutalist",
  },
];

export const services: Service[] = [
  {
    id: "s1",
    title: "AI-Assisted Engineering",
    description:
      "We pair senior engineers with AI tooling to ship production code 3x faster — without cutting corners on quality.",
    icon: "Sparkles",
    span: "md:col-span-2",
  },
  {
    id: "s2",
    title: "Web Platforms",
    description: "Next.js, edge-rendered, blazing fast and SEO-perfect.",
    icon: "Globe",
    span: "md:col-span-1",
  },
  {
    id: "s3",
    title: "3D & Immersive",
    description: "WebGL experiences with React Three Fiber.",
    icon: "Box",
    span: "md:col-span-1",
  },
  {
    id: "s4",
    title: "Design Systems",
    description: "Pixel-perfect, accessible component libraries.",
    icon: "Layers",
    span: "md:col-span-1",
  },
  {
    id: "s5",
    title: "Cloud & Backend",
    description: "Type-safe APIs, Supabase, and serverless at scale.",
    icon: "Server",
    span: "md:col-span-2",
  },
];

export const faqs: Faq[] = [
  {
    id: "f1",
    question: "How fast can you ship an MVP?",
    answer:
      "Most MVPs go live in 4–8 weeks. Our AI-assisted workflow compresses the boilerplate so we spend our time on product, not plumbing.",
  },
  {
    id: "f2",
    question: "What does your tech stack look like?",
    answer:
      "Next.js (App Router), TypeScript, Tailwind, Framer Motion, React Three Fiber, and Supabase/Postgres — deployed on the edge.",
  },
  {
    id: "f3",
    question: "Do you handle design as well as development?",
    answer:
      "Yes. We're a full-stack studio: brand, UI/UX, motion design, and engineering all under one roof.",
  },
  {
    id: "f4",
    question: "How do you price projects?",
    answer:
      "Fixed-scope sprints or monthly retainers. We scope tightly up front so there are no surprises.",
  },
  {
    id: "f5",
    question: "Can you work with our existing team?",
    answer:
      "Absolutely — we embed with in-house teams, contribute to your repos, and follow your conventions.",
  },
];

export const forumCategories: ForumCategory[] = [
  {
    id: "c1",
    slug: "general",
    name: "General",
    description: "Introductions and everything else.",
    threadCount: 128,
  },
  {
    id: "c2",
    slug: "nextjs",
    name: "Next.js",
    description: "App Router, RSC, caching and routing.",
    threadCount: 342,
  },
  {
    id: "c3",
    slug: "3d-webgl",
    name: "3D / WebGL",
    description: "React Three Fiber, shaders, performance.",
    threadCount: 96,
  },
  {
    id: "c4",
    slug: "ai-dev",
    name: "AI-Assisted Dev",
    description: "Workflows, prompts, and tooling.",
    threadCount: 210,
  },
];

export const forumThreads: ForumThread[] = [
  {
    id: "t1",
    category_id: "c2",
    title: "Best pattern for streaming Server Components?",
    author: "ada.dev",
    excerpt: "I'm trying to stream a dashboard while keeping the shell static…",
    replies: 24,
    created_at: "2026-06-20T10:00:00Z",
  },
  {
    id: "t2",
    category_id: "c3",
    title: "Instanced meshes vs. points for a 5k particle field",
    author: "glsl_gabe",
    excerpt: "Benchmarks inside. Points win on mobile, instances on desktop…",
    replies: 11,
    created_at: "2026-06-22T14:30:00Z",
  },
  {
    id: "t3",
    category_id: "c4",
    title: "Show your AI-assisted PR workflow",
    author: "ship.fast",
    excerpt: "Dropping our internal checklist for review-with-AI here…",
    replies: 47,
    created_at: "2026-06-25T09:15:00Z",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Maya Chen",
    role: "VP Product",
    company: "Nebula",
    rating: 5,
    body: "They delivered a 3D analytics platform in half the time we budgeted. Genuinely the best engineering partner we've worked with.",
    created_at: "2026-05-02T00:00:00Z",
  },
  {
    id: "r2",
    author: "Tom Rivera",
    role: "Founder",
    company: "Pulse",
    rating: 5,
    body: "The attention to motion and detail is unreal. Our conversion jumped immediately after launch.",
    created_at: "2026-05-18T00:00:00Z",
  },
  {
    id: "r3",
    author: "Priya N.",
    role: "CTO",
    company: "Orbit",
    rating: 4,
    body: "Shipped our neobank MVP in six weeks. Clean, type-safe code we could actually maintain.",
    created_at: "2026-06-01T00:00:00Z",
  },
  {
    id: "r4",
    author: "Leo Park",
    role: "Head of Design",
    company: "Lumen",
    rating: 5,
    body: "Rare to find a team that codes as well as it designs. The glassmorphic UI they built is stunning.",
    created_at: "2026-06-10T00:00:00Z",
  },
];
