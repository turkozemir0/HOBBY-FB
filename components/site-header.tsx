import Link from "next/link";
import { Plus, Trophy } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-pitch/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-flame text-sm font-black text-bone shadow-[0_8px_20px_rgba(255,90,42,0.28)]">
            FC
          </span>
          <span className="font-display text-xl font-black tracking-normal text-ink">FanCall</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/#on-fire"
            className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white/45 px-3 py-2 text-sm font-bold text-ink/75 transition hover:border-ink/20 hover:bg-white sm:flex"
          >
            <Trophy size={16} />
            On fire
          </Link>
          <Link
            href="/new"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-bone transition hover:bg-flame"
          >
            <Plus size={16} />
            New call
          </Link>
        </nav>
      </div>
    </header>
  );
}
