import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewsMasonry from "@/components/reviews/ReviewsMasonry";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What clients say about working with us.",
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved by the teams we build with"
        subtitle="Real words from founders, CTOs and product leaders."
      />
      <ReviewsMasonry />
    </div>
  );
}
