"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, Loader2 } from "lucide-react";
import ReviewForm from "@/components/reviews/ReviewForm";
import type { Review } from "@/lib/types";
import { fadeUp } from "@/lib/motion";

export default function ReviewsMasonry() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((d) => setReviews(d.reviews ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* Masonry via CSS columns */}
      <div>
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
            {reviews.map((r) => (
              <motion.figure
                key={r.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="glass break-inside-avoid rounded-2xl p-5"
              >
                <Quote className="h-6 w-6 text-accent/60" />
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90">
                  {r.body}
                </blockquote>
                <div className="mt-4 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < r.rating ? "fill-accent text-accent" : "text-muted/40"
                      }`}
                    />
                  ))}
                </div>
                <figcaption className="mt-3 text-sm">
                  <span className="font-medium">{r.author}</span>
                  <span className="text-muted">
                    {r.role || r.company
                      ? ` · ${[r.role, r.company].filter(Boolean).join(", ")}`
                      : ""}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>

      {/* Form — prepend new reviews optimistically */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ReviewForm onCreated={(r) => setReviews((prev) => [r, ...prev])} />
      </div>
    </div>
  );
}
