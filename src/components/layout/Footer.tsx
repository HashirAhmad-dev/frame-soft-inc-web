import Link from "next/link";
import { Hexagon, Globe, MessageCircle, AtSign } from "lucide-react";
import { AGENCY } from "@/lib/data";

const cols = [
  {
    title: "Studio",
    links: [
      { href: "/about", label: "About" },
      { href: "/reviews", label: "Reviews" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/forum", label: "Forum" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 px-4 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Hexagon className="h-6 w-6 text-accent" strokeWidth={2.2} />
            <span className="text-gradient">{AGENCY.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{AGENCY.tagline}</p>
          <div className="mt-5 flex gap-3">
            {[Globe, MessageCircle, AtSign].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="glass rounded-xl p-2 text-muted transition-colors hover:text-foreground"
                aria-label="social link"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold">{col.title}</h3>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {AGENCY.name}. All rights reserved.
        </p>
        <p>Built with Next.js, R3F &amp; Supabase.</p>
      </div>
    </footer>
  );
}
