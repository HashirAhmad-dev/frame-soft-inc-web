"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Loader2, Check } from "lucide-react";
import FloatingInput from "@/components/ui/FloatingInput";
import MagneticButton from "@/components/ui/MagneticButton";
import type { Review } from "@/lib/types";

interface Errors {
  author?: string;
  body?: string;
  rating?: string;
}

export default function ReviewForm({
  onCreated,
}: {
  onCreated: (review: Review) => void;
}) {
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // Real-time field validation.
  function validate(next: Partial<{ author: string; body: string; rating: number }>) {
    const a = next.author ?? author;
    const b = next.body ?? body;
    const r = next.rating ?? rating;
    const e: Errors = {};
    if (!a.trim()) e.author = "Your name is required.";
    if (b.trim().length < 10) e.body = "At least 10 characters, please.";
    if (r < 1 || r > 5) e.rating = "Pick a rating.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate({})) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, role, company, body, rating }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to submit.");
      onCreated(data.review);
      setDone(true);
      setAuthor("");
      setRole("");
      setCompany("");
      setBody("");
      setRating(5);
      setTimeout(() => setDone(false), 2500);
    } catch (err) {
      setErrors({ body: err instanceof Error ? err.message : "Error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="glass rounded-3xl p-6">
      <h3 className="text-lg font-semibold">Leave a review</h3>
      <p className="mt-1 text-sm text-muted">
        Worked with us? We&apos;d love to hear about it.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <FloatingInput
          label="Your name"
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (errors.author) validate({ author: e.target.value });
          }}
          error={errors.author}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingInput
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <FloatingInput
            label="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <FloatingInput
          as="textarea"
          label="Your review"
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            if (errors.body) validate({ body: e.target.value });
          }}
          error={errors.body}
        />

        {/* Star rating */}
        <div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(n)}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
              >
                <Star
                  className={`h-6 w-6 transition-colors ${
                    n <= (hover || rating)
                      ? "fill-accent text-accent"
                      : "text-muted"
                  }`}
                />
              </button>
            ))}
          </div>
          {errors.rating && (
            <p className="mt-1 text-xs text-red-400">{errors.rating}</p>
          )}
        </div>

        <div className="flex justify-end">
          <MagneticButton type="submit" disabled={submitting || done}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
              </>
            ) : done ? (
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-2"
              >
                <Check className="h-4 w-4" /> Thank you!
              </motion.span>
            ) : (
              "Submit review"
            )}
          </MagneticButton>
        </div>
      </div>
    </form>
  );
}
