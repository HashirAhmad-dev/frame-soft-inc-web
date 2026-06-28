import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ForumBoard from "@/components/forum/ForumBoard";

export const metadata: Metadata = {
  title: "Developer Forum",
  description: "Discuss Next.js, 3D/WebGL and AI-assisted development.",
};

export default function ForumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="Community"
        title="Developer Forum"
        subtitle="Browse categories, read threads, and share what you're building."
      />
      <ForumBoard />
    </div>
  );
}
