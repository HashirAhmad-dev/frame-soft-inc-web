"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Plus, Loader2, Info, ChevronDown } from "lucide-react";
import FloatingInput from "@/components/ui/FloatingInput";
import MagneticButton from "@/components/ui/MagneticButton";
import type { ForumCategory, ForumThread } from "@/lib/types";
import { fadeUp, staggerContainer } from "@/lib/motion";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days > 0) return `${days}d ago`;
  const hrs = Math.floor(diff / 3_600_000);
  if (hrs > 0) return `${hrs}h ago`;
  return "just now";
}

export default function ForumBoard() {
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [activeCat, setActiveCat] = useState<string | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // New-post form state
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [postCat, setPostCat] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/forum")
      .then((r) => r.json())
      .then((d) => {
        setCategories(d.categories ?? []);
        setThreads(d.threads ?? []);
        setPostCat(d.categories?.[0]?.id ?? "");
      })
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(
    () =>
      activeCat === "all"
        ? threads
        : threads.filter((t) => t.category_id === activeCat),
    [threads, activeCat],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/forum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, excerpt, category_id: postCat }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to post.");
      setThreads((prev) => [data.thread, ...prev]);
      setTitle("");
      setExcerpt("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Sample-data notice */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent-2/20 bg-accent-2/5 px-4 py-3 text-sm text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
        <p>
          This is a live demo forum running on{" "}
          <span className="text-foreground">sample data</span>. Filtering,
          expanding threads and posting all work — new posts persist for your
          session. Connect Supabase to make them permanent.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
      {/* Categories */}
      <aside className="flex flex-col gap-2">
        <button
          onClick={() => setActiveCat("all")}
          className={`glass rounded-xl px-4 py-3 text-left text-sm transition ${
            activeCat === "all" ? "border-accent/50 text-foreground" : "text-muted"
          }`}
        >
          All threads
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCat(c.id)}
            className={`glass rounded-xl px-4 py-3 text-left transition ${
              activeCat === c.id ? "border-accent/50" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{c.name}</span>
              <span className="text-xs text-muted">{c.threadCount}</span>
            </div>
            <p className="mt-0.5 text-xs text-muted">{c.description}</p>
          </button>
        ))}
      </aside>

      <div className="flex flex-col gap-6">
        {/* New post */}
        <form onSubmit={submit} className="glass rounded-3xl p-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Plus className="h-5 w-5 text-accent-2" /> Start a thread
          </h3>
          <div className="mt-5 flex flex-col gap-4">
            <FloatingInput
              label="Thread title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              minLength={4}
            />
            <FloatingInput
              as="textarea"
              label="What's on your mind?"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
            {/* Custom chevron — hide the native arrow for a clean, aligned look */}
            <div className="relative">
              <select
                value={postCat}
                onChange={(e) => setPostCat(e.target.value)}
                className="glass w-full appearance-none rounded-2xl px-4 py-3 pr-11 text-sm text-foreground outline-none focus:border-accent/60"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id} className="bg-surface">
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <div className="flex justify-end">
              <MagneticButton type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Posting…
                  </>
                ) : (
                  "Post thread"
                )}
              </MagneticButton>
            </div>
          </div>
        </form>

        {/* Threads */}
        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-3"
          >
            {visible.map((t) => {
              const open = expanded === t.id;
              return (
                <motion.li
                  key={t.id}
                  variants={fadeUp}
                  className="glass overflow-hidden rounded-2xl transition-colors hover:border-white/25"
                >
                  <button
                    onClick={() => setExpanded(open ? null : t.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                    aria-expanded={open}
                  >
                    <div>
                      <h4 className="font-medium">{t.title}</h4>
                      <p className="mt-1 text-sm text-muted">{t.excerpt}</p>
                      <p className="mt-3 text-xs text-muted">
                        by <span className="text-accent-2">@{t.author}</span> ·{" "}
                        {timeAgo(t.created_at)}
                      </p>
                    </div>
                    <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" /> {t.replies}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="border-t border-white/10 px-5 py-4 text-sm text-muted">
                          <p className="italic">
                            Sample thread preview — this demo doesn&apos;t store
                            full replies yet. In production this expands into the
                            full discussion with {t.replies} replies, fetched
                            from Supabase.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
            {visible.length === 0 && (
              <p className="py-10 text-center text-sm text-muted">
                No threads here yet — be the first to post.
              </p>
            )}
          </motion.ul>
        )}
      </div>
      </div>
    </>
  );
}
