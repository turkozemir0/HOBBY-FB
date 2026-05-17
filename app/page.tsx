import { Search } from "lucide-react";
import { ProposalCard } from "@/components/proposal-card";
import { SiteHeader } from "@/components/site-header";
import { getProposalViews } from "@/lib/data";

export default function HomePage() {
  const proposals = getProposalViews().sort((a, b) => b.supportCount - a.supportCount);
  const onFire = proposals.filter((proposal) => proposal.hypeLevel === "on_fire").slice(0, 6);
  const trending = proposals.filter((proposal) => proposal.hypeLevel !== "on_fire").slice(0, 12);

  return (
    <main className="min-h-screen overflow-hidden text-ink">
      <SiteHeader />
      <section className="relative border-b border-ink/10">
        <div className="stadium-grid absolute inset-0" />
        <div className="confetti-field absolute inset-0 opacity-80" />
        <div className="relative mx-auto grid min-h-[500px] max-w-7xl content-end gap-8 px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="inline-flex rounded-full bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-flame shadow-sm">
              Global football hype board
            </p>
            <h1 className="mt-5 font-display text-6xl font-black leading-[0.88] sm:text-8xl lg:text-9xl">
              FanCall
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-bold text-ink/72 sm:text-2xl">
              Back impossible moves, argue with friends, and send the loudest fan calls into the timeline.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                placeholder="Search player, club, league"
                className="h-13 min-h-12 w-full rounded-full border border-ink/10 bg-white/78 px-11 text-ink outline-none shadow-sm backdrop-blur transition placeholder:text-muted focus:border-flame"
              />
            </label>
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {["All", "Premier League", "La Liga", "Super Lig", "MLS"].map((filter) => (
                <button
                  key={filter}
                  className="min-h-12 shrink-0 rounded-full border border-ink/10 bg-white/60 px-4 text-sm font-bold text-ink/72 transition hover:border-ink/20 hover:bg-white hover:text-ink"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="on-fire" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-flame">On fire</p>
            <h2 className="mt-1 font-display text-3xl font-black">The loudest calls today</h2>
          </div>
          <p className="hidden text-sm font-bold text-ink/55 sm:block">Hype-first seed board · live voting ready</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {onFire.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} featured />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-berry">Trending</p>
          <h2 className="mt-1 font-display text-3xl font-black">Fresh transfer chants</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {trending.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} />
          ))}
        </div>
      </section>
    </main>
  );
}
