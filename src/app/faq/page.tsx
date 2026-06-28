import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with us.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="Questions"
        title="Frequently asked"
        subtitle="Everything you need to know before we kick off."
      />
      <FaqAccordion items={faqs} />
    </div>
  );
}
