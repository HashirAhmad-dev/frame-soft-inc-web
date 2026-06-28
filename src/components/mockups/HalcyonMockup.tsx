// Halcyon Metrics — Glassmorphism analytics dashboard mockup.
// Dark, neon-accented, frosted panels over an aurora background.
import {
  LayoutDashboard,
  BarChart3,
  Globe2,
  Settings,
  Bell,
  Search,
  TrendingUp,
  Users,
  Activity,
  DollarSign,
} from "lucide-react";

const stats = [
  { label: "Active Users", value: "48.2k", delta: "+12.4%", icon: Users },
  { label: "Revenue", value: "$92.4k", delta: "+8.1%", icon: DollarSign },
  { label: "Events / s", value: "1,204", delta: "+3.7%", icon: Activity },
  { label: "Latency", value: "84ms", delta: "-6.2%", icon: TrendingUp },
];

// Pre-computed points for the fake area chart.
const points = [40, 60, 45, 80, 65, 95, 70, 110, 90, 130, 120, 150];

export default function HalcyonMockup() {
  const max = Math.max(...points);
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 100;
      const y = 100 - (p / max) * 100;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className="relative flex min-h-[640px] bg-[#070912] text-zinc-100">
      {/* Aurora */}
      <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(40rem_20rem_at_20%_-10%,rgba(124,92,255,0.25),transparent),radial-gradient(40rem_20rem_at_90%_10%,rgba(34,211,238,0.18),transparent)]" />

      {/* Sidebar */}
      <aside className="relative z-10 flex w-16 flex-col items-center gap-6 border-r border-white/10 bg-white/5 py-6 backdrop-blur-xl">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold text-white">
          H
        </div>
        {[LayoutDashboard, BarChart3, Globe2, Settings].map((Icon, i) => (
          <button
            key={i}
            className={`grid h-10 w-10 place-items-center rounded-xl ${
              i === 0 ? "bg-white/10 text-cyan-300" : "text-zinc-500"
            }`}
          >
            <Icon className="h-5 w-5" />
          </button>
        ))}
      </aside>

      {/* Main */}
      <main className="relative z-10 flex-1 p-6">
        {/* Topbar */}
        <header className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold">Overview</h1>
            <p className="text-sm text-zinc-400">Real-time telemetry · last 24h</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-400 backdrop-blur-xl sm:flex">
              <Search className="h-4 w-4" /> Search metrics…
            </div>
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <Bell className="h-4 w-4" />
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500" />
          </div>
        </header>

        {/* Stat cards */}
        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-cyan-300" />
                <span className="text-xs font-medium text-emerald-400">
                  {s.delta}
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-zinc-400">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Chart + side panel */}
        <section className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Traffic</h2>
              <div className="flex gap-1 text-xs">
                {["24h", "7d", "30d"].map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-md px-2 py-1 ${
                      i === 0 ? "bg-cyan-400/20 text-cyan-300" : "text-zinc-500"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-4 h-44 w-full">
              <defs>
                <linearGradient id="halcyonFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#halcyonFill)" />
              <path d={path} fill="none" stroke="#22d3ee" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <h2 className="font-semibold">Top Regions</h2>
            <ul className="mt-4 space-y-4 text-sm">
              {[
                ["North America", 72, "#7c5cff"],
                ["Europe", 54, "#22d3ee"],
                ["Asia", 38, "#a78bfa"],
                ["LATAM", 21, "#34d399"],
              ].map(([name, pct, color]) => (
                <li key={name as string}>
                  <div className="flex justify-between text-zinc-300">
                    <span>{name}</span>
                    <span className="text-zinc-500">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: color as string }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
