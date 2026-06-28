// Auralis AI — Aurora + Neo-Brutalist mockup.
// Thick black borders, hard offset shadows and oversized type, set against a
// soft aurora gradient mesh. A mocked AI chat panel anchors the layout.
import { Sparkles, ArrowUp, Paperclip, Zap, Bot, User } from "lucide-react";

const hard = "border-2 border-black shadow-[5px_5px_0_0_#000]";

export default function AuralisMockup() {
  return (
    <div className="relative min-h-[640px] overflow-hidden bg-[#fdf7ee] p-6 text-black">
      {/* Aurora mesh */}
      <div className="pointer-events-none absolute inset-0 opacity-80 [background:radial-gradient(30rem_18rem_at_15%_0%,rgba(124,92,255,0.35),transparent),radial-gradient(28rem_16rem_at_85%_15%,rgba(255,107,170,0.3),transparent),radial-gradient(26rem_18rem_at_60%_100%,rgba(34,211,238,0.3),transparent)]" />

      <div className="relative z-10">
        {/* Nav */}
        <header className="flex items-center justify-between">
          <div className={`flex items-center gap-2 rounded-xl bg-white px-3 py-2 font-black ${hard}`}>
            <Sparkles className="h-5 w-5" /> AURALIS
          </div>
          <nav className="hidden gap-2 md:flex">
            {["Product", "Pricing", "Docs"].map((n) => (
              <span key={n} className="px-3 py-2 text-sm font-bold">
                {n}
              </span>
            ))}
          </nav>
          <button className={`rounded-xl bg-[#7c5cff] px-4 py-2 text-sm font-black text-white ${hard}`}>
            Try free
          </button>
        </header>

        {/* Hero */}
        <section className="mt-10 max-w-2xl">
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#ffe14d] px-3 py-1 text-xs font-black ${hard}`}>
            <Zap className="h-3.5 w-3.5" /> NOW WITH TOOL USE
          </span>
          <h1 className="mt-4 text-5xl font-black leading-[1.15] tracking-tight sm:text-6xl">
            The AI that
            <br />
            <span className="box-decoration-clone bg-[#7c5cff] px-2 py-1 leading-tight text-white">
              actually ships.
            </span>
          </h1>
          <p className="mt-4 max-w-md text-lg font-medium text-black/70">
            Streaming answers, real tools, and a UI you&apos;ll want to live in.
          </p>
        </section>

        {/* Chat + feature column */}
        <section className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          {/* Chat panel */}
          <div className={`rounded-2xl bg-white ${hard}`}>
            <div className="flex items-center gap-2 border-b-2 border-black px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#7c5cff]" />
              <span className="font-black">Auralis Chat</span>
            </div>
            <div className="space-y-4 p-4">
              <div className="flex gap-3">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#22d3ee] ${hard}`}>
                  <User className="h-4 w-4" />
                </span>
                <p className="rounded-xl rounded-tl-none border-2 border-black bg-[#fdf7ee] px-3 py-2 text-sm font-medium">
                  Summarize our Q3 churn and draft a win-back email.
                </p>
              </div>
              <div className="flex flex-row-reverse gap-3">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#7c5cff] text-white ${hard}`}>
                  <Bot className="h-4 w-4" />
                </span>
                <div className="rounded-xl rounded-tr-none border-2 border-black bg-[#ede7ff] px-3 py-2 text-sm font-medium">
                  Churn rose 2.1% in Q3, driven by the Starter tier. Here&apos;s a
                  3-touch win-back sequence →
                  <div className="mt-2 flex gap-1.5">
                    <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold ring-1 ring-black">
                      analytics.query()
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold ring-1 ring-black">
                      email.draft()
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Composer */}
            <div className="flex items-center gap-2 border-t-2 border-black p-3">
              <Paperclip className="h-5 w-5" />
              <div className="flex-1 rounded-lg border-2 border-black bg-[#fdf7ee] px-3 py-2 text-sm text-black/50">
                Ask Auralis anything…
              </div>
              <button className={`grid h-9 w-9 place-items-center rounded-lg bg-[#7c5cff] text-white ${hard}`}>
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Feature blocks */}
          <div className="space-y-4">
            {[
              { t: "Streaming UI", d: "Tokens render the instant they arrive.", c: "#ffd6e0" },
              { t: "Real Tools", d: "Query DBs, call APIs, run code.", c: "#d6ffe0" },
              { t: "Your Data", d: "RAG over your docs, privately.", c: "#d6e8ff" },
            ].map((f) => (
              <div key={f.t} className={`rounded-2xl p-4 ${hard}`} style={{ background: f.c }}>
                <h3 className="text-lg font-black">{f.t}</h3>
                <p className="text-sm font-medium text-black/70">{f.d}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
