// Northwind Pay — Neumorphism fintech / neobank mockup.
// Classic soft-UI: monochrome surface where elements extrude via paired
// light/dark shadows. Single accent (indigo) for emphasis.
import {
  Home,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Send,
  Wifi,
  PieChart,
} from "lucide-react";

const out =
  "shadow-[6px_6px_14px_#c4c9d4,-6px_-6px_14px_#ffffff]";
const inset =
  "shadow-[inset_5px_5px_12px_#c4c9d4,inset_-5px_-5px_12px_#ffffff]";

const txns = [
  { name: "Spotify", sub: "Subscription", amt: "-$9.99", icon: ArrowUpRight },
  { name: "Salary", sub: "Acme Corp", amt: "+$4,200", icon: ArrowDownLeft },
  { name: "Whole Foods", sub: "Groceries", amt: "-$86.40", icon: ArrowUpRight },
  { name: "Refund", sub: "Amazon", amt: "+$24.00", icon: ArrowDownLeft },
];

export default function NorthwindMockup() {
  return (
    <div className="min-h-[640px] bg-[#e6e9f0] p-6 text-[#4a5168]">
      {/* Top bar */}
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#8a90a6]">Good morning,</p>
          <h1 className="text-xl font-bold text-[#3a4060]">Alex Mercer</h1>
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-[#e6e9f0] ${out}`}>
          <span className="text-lg font-bold text-[#5b63d6]">A</span>
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Virtual card */}
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#5b63d6] to-[#7b4ed6] p-6 text-white shadow-[10px_10px_24px_#c4c9d4]">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium opacity-80">Northwind Pay</span>
              <Wifi className="h-5 w-5 rotate-90 opacity-80" />
            </div>
            <p className="mt-8 text-2xl font-semibold tracking-[0.2em]">
              •••• •••• •••• 4827
            </p>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase opacity-70">Balance</p>
                <p className="text-xl font-bold">$12,840.55</p>
              </div>
              <div className="h-7 w-11 rounded-md bg-white/30" />
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Send", icon: Send },
              { label: "Request", icon: ArrowDownLeft },
              { label: "Top up", icon: Plus },
            ].map((a) => (
              <button
                key={a.label}
                className={`flex flex-col items-center gap-2 rounded-2xl bg-[#e6e9f0] py-4 text-sm font-semibold ${out}`}
              >
                <span className={`grid h-11 w-11 place-items-center rounded-xl bg-[#e6e9f0] text-[#5b63d6] ${inset}`}>
                  <a.icon className="h-5 w-5" />
                </span>
                {a.label}
              </button>
            ))}
          </div>

          {/* Transactions */}
          <div className={`rounded-2xl bg-[#e6e9f0] p-5 ${out}`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[#3a4060]">Transactions</h2>
              <span className="text-xs font-semibold text-[#5b63d6]">See all</span>
            </div>
            <ul className="mt-4 space-y-3">
              {txns.map((t) => (
                <li key={t.name} className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl bg-[#e6e9f0] ${inset}`}>
                    <t.icon
                      className={`h-4 w-4 ${
                        t.amt.startsWith("+") ? "text-emerald-500" : "text-[#8a90a6]"
                      }`}
                    />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#3a4060]">{t.name}</p>
                    <p className="text-xs text-[#8a90a6]">{t.sub}</p>
                  </div>
                  <span
                    className={`text-sm font-bold ${
                      t.amt.startsWith("+") ? "text-emerald-500" : "text-[#3a4060]"
                    }`}
                  >
                    {t.amt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column — spending ring */}
        <div className={`flex flex-col items-center rounded-2xl bg-[#e6e9f0] p-6 ${out}`}>
          <div className="flex w-full items-center justify-between">
            <h2 className="font-bold text-[#3a4060]">Spending</h2>
            <PieChart className="h-5 w-5 text-[#5b63d6]" />
          </div>
          <div className={`relative mt-6 grid h-40 w-40 place-items-center rounded-full bg-[#e6e9f0] ${inset}`}>
            <svg viewBox="0 0 36 36" className="absolute h-40 w-40 -rotate-90">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#d3d7e3" strokeWidth="3" />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#5b63d6"
                strokeWidth="3"
                strokeDasharray="68 100"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-[#3a4060]">68%</p>
              <p className="text-xs text-[#8a90a6]">of budget</p>
            </div>
          </div>
          <div className="mt-6 w-full space-y-3 text-sm">
            {[
              ["Housing", "$1,200", "#5b63d6"],
              ["Food", "$540", "#7b4ed6"],
              ["Transit", "$210", "#9d7cf0"],
            ].map(([k, v, c]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#6a7090]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                  {k}
                </span>
                <span className="font-semibold text-[#3a4060]">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <nav className={`mx-auto mt-6 flex max-w-xs items-center justify-around rounded-2xl bg-[#e6e9f0] px-6 py-3 ${out}`}>
        {[Home, CreditCard, PieChart, Send].map((Icon, i) => (
          <Icon
            key={i}
            className={`h-5 w-5 ${i === 0 ? "text-[#5b63d6]" : "text-[#9aa0b6]"}`}
          />
        ))}
      </nav>
    </div>
  );
}
