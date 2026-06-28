// Verge Market — Claymorphism e-commerce storefront mockup.
// Soft pastel palette, puffy inflated cards with double inner/outer shadows.
import { ShoppingBag, Heart, Search, Star, Plus } from "lucide-react";

const clay =
  "shadow-[8px_8px_20px_rgba(190,170,210,0.55),-8px_-8px_20px_rgba(255,255,255,0.9)]";
const clayInset =
  "shadow-[inset_4px_4px_10px_rgba(190,170,210,0.5),inset_-4px_-4px_10px_rgba(255,255,255,0.9)]";

const products = [
  { name: "Drift Sneakers", price: "$128", tag: "New", c: "#ffd6e0" },
  { name: "Cloud Backpack", price: "$94", tag: "-20%", c: "#d6e8ff" },
  { name: "Aero Bottle", price: "$32", tag: "Hot", c: "#d8f5e3" },
  { name: "Lumen Lamp", price: "$76", tag: "New", c: "#fff0d6" },
];

export default function VergeMockup() {
  return (
    <div className="min-h-[640px] bg-[#f3eefb] p-6 text-[#4b3b6b]">
      {/* Nav */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#6b4ea8]">
          <span className={`grid h-10 w-10 place-items-center rounded-2xl bg-[#f3eefb] ${clay}`}>
            V
          </span>
          Verge
        </div>
        <nav className="hidden gap-6 text-sm font-semibold md:flex">
          <span className="text-[#6b4ea8]">Shop</span>
          <span className="opacity-60">Collections</span>
          <span className="opacity-60">About</span>
        </nav>
        <div className="flex items-center gap-3">
          <button className={`grid h-10 w-10 place-items-center rounded-2xl bg-[#f3eefb] ${clay}`}>
            <Search className="h-4 w-4" />
          </button>
          <button className={`grid h-10 w-10 place-items-center rounded-2xl bg-[#f3eefb] ${clay}`}>
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Hero banner */}
      <section className={`mt-6 flex items-center justify-between gap-6 rounded-[2rem] bg-gradient-to-br from-[#e9ddff] to-[#ffe1ee] p-8 ${clay}`}>
        <div>
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-[#a05cc0]">
            SUMMER DROP
          </span>
          <h1 className="mt-3 max-w-sm text-3xl font-extrabold leading-tight">
            Soft goods, seriously good design.
          </h1>
          <button className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#6b4ea8] px-6 py-3 text-sm font-bold text-white shadow-[6px_6px_16px_rgba(107,78,168,0.45)]">
            Shop the drop
          </button>
        </div>
        <div className={`hidden h-36 w-36 shrink-0 place-items-center rounded-[2rem] bg-[#fff3fb] sm:grid ${clayInset}`}>
          <ShoppingBag className="h-14 w-14 text-[#c98bd9]" />
        </div>
      </section>

      {/* Category pills */}
      <div className="mt-6 flex gap-3 overflow-x-auto pb-1">
        {["All", "Apparel", "Bags", "Home", "Drinkware"].map((c, i) => (
          <span
            key={c}
            className={`whitespace-nowrap rounded-2xl px-5 py-2 text-sm font-semibold ${
              i === 0
                ? "bg-[#6b4ea8] text-white shadow-[4px_4px_12px_rgba(107,78,168,0.4)]"
                : `bg-[#f3eefb] ${clay}`
            }`}
          >
            {c}
          </span>
        ))}
      </div>

      {/* Product grid */}
      <section className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {products.map((p) => (
          <div key={p.name} className={`rounded-[1.75rem] bg-[#f3eefb] p-4 ${clay}`}>
            <div
              className={`relative grid h-32 place-items-center rounded-[1.25rem] ${clayInset}`}
              style={{ background: p.c }}
            >
              <span className="absolute left-2 top-2 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-[#a05cc0]">
                {p.tag}
              </span>
              <Heart className="absolute right-2 top-2 h-4 w-4 text-[#b58bd0]" />
              <Star className="h-10 w-10 text-white/70" />
            </div>
            <h3 className="mt-3 text-sm font-bold">{p.name}</h3>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-extrabold text-[#6b4ea8]">{p.price}</span>
              <button className="grid h-8 w-8 place-items-center rounded-xl bg-[#6b4ea8] text-white shadow-[3px_3px_8px_rgba(107,78,168,0.45)]">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
