import { type ReactNode } from "react";

interface MockupFrameProps {
  url: string;
  children: ReactNode;
}

/**
 * A stylized browser window that frames a project mockup, with traffic-light
 * dots, a fake URL bar and a persistent "MOCKUP" badge. Theme-agnostic — the
 * child mockup supplies its own background and design language.
 */
export default function MockupFrame({ url, children }: MockupFrameProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 shadow-2xl shadow-black/50">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-[#15161d] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-2 rounded-md bg-black/40 px-3 py-1.5 text-xs text-zinc-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          {url}
        </div>
        <span className="rounded-md bg-amber-400/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400">
          Mockup
        </span>
      </div>
      {/* Mockup content */}
      <div className="relative">{children}</div>
    </div>
  );
}
