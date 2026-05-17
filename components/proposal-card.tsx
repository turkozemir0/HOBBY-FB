"use client";

import Link from "next/link";
import { ArrowUpRight, Flame, Share2 } from "lucide-react";
import { useState } from "react";
import { getHypeLabel, getHypeMarks } from "@/lib/hype";
import type { ProposalView } from "@/lib/types";
import { ShareActions } from "@/components/share-actions";
import { VoteModal } from "@/components/vote-modal";

type ProposalCardProps = {
  proposal: ProposalView;
  featured?: boolean;
};

export function ProposalCard({ proposal, featured = false }: ProposalCardProps) {
  const [supportCount, setSupportCount] = useState(proposal.supportCount);
  const [showVote, setShowVote] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const isOnFire = proposal.hypeLevel === "on_fire";
  const gradient = `linear-gradient(135deg, ${proposal.targetTeam.primaryColor}, ${proposal.targetTeam.secondaryColor})`;

  return (
    <>
      <article
        className={[
          "reveal-in group relative overflow-hidden rounded-[28px] p-5 text-ink transition duration-300 hover:-translate-y-1",
          isOnFire ? "on-fire-card" : "border border-ink/10 bg-bone/88 shadow-[0_14px_34px_rgba(36,25,40,0.1)] hover:border-ink/18",
          featured ? "min-h-[320px]" : "min-h-[280px]"
        ].join(" ")}
      >
        <div className="absolute inset-x-0 top-0 h-2" style={{ background: gradient }} />
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-flame">
              {getHypeLabel(proposal.hypeLevel)}
            </p>
            <p className="mt-1 text-xs font-bold uppercase text-muted">{getHypeMarks(proposal.hypeLevel)}</p>
          </div>
          <span className="rounded-full border border-ink/10 bg-white/72 px-3 py-1 text-xs font-black text-ink/70">
            {proposal.targetTeam.shortName}
          </span>
        </div>

        <div className="mt-8">
          <p className="text-sm font-bold text-muted">{proposal.player.nationality}</p>
          <h3 className="mt-2 font-display text-3xl font-black leading-none text-ink sm:text-4xl">
            {proposal.player.name}
          </h3>
          <p className="mt-3 text-lg font-black text-ink">
            Fan target: {proposal.targetTeam.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            Club watch: {proposal.player.currentTeam ?? "unverified"} · {proposal.position}
          </p>
        </div>

        <div className="mt-8 grid gap-3">
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 font-black">
                <Flame size={16} className="text-flame" />
                {supportCount.toLocaleString("en-US")} supporters
              </span>
              <span className="font-bold text-ink/62">{proposal.approvalRate}% approval</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-flame"
                style={{ width: `${Math.min(proposal.approvalRate, 100)}%` }}
              />
            </div>
          </div>

          <p className="text-xs text-muted">
            by {proposal.proposedBy ? `@${proposal.proposedBy}` : "Anonymous"} · {proposal.targetTeam.league}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setShowVote(true)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-flame px-3 py-2 text-sm font-black text-bone shadow-[0_10px_20px_rgba(255,90,42,0.22)] transition hover:bg-berry"
            >
              <Flame size={16} />
              Support
            </button>
            <button
              type="button"
              onClick={() => setShowShare((value) => !value)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-2 text-sm font-bold text-ink transition hover:border-ink/20 hover:bg-white"
            >
              <Share2 size={16} />
              Share
            </button>
          </div>

          {showShare && <ShareActions proposal={{ ...proposal, supportCount }} compact />}

          <Link
            href={`/p/${proposal.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-ink/58 transition hover:text-ink"
          >
            Open call page
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </article>

      {showVote && (
        <VoteModal
          proposal={{ ...proposal, supportCount }}
          onClose={() => setShowVote(false)}
          onVoted={() => setSupportCount((value) => value + 1)}
        />
      )}
    </>
  );
}
