// Shared domain types used across the app and API routes.

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  // Tailwind grid span classes — drives the Bento layout.
  span: string;
  accent: "violet" | "cyan";
  // Design language used in the project's mockup case-study page.
  morphism: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  span: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface ForumCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  threadCount: number;
}

export interface ForumThread {
  id: string;
  category_id: string;
  title: string;
  author: string;
  excerpt: string;
  replies: number;
  created_at: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  company: string;
  rating: number; // 1..5
  body: string;
  created_at: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
