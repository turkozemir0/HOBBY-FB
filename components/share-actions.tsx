"use client";

import { Copy, Send, Share2 } from "lucide-react";
import { useState } from "react";
import { getProposalUrl, getWhatsAppUrl, getXIntentUrl } from "@/lib/share";
import type { ProposalView } from "@/lib/types";

type ShareActionsProps = {
  proposal: ProposalView;
  compact?: boolean;
};

export function ShareActions({ proposal, compact = false }: ShareActionsProps) {
  const [copied, setCopied] = useState(false);
  const proposalUrl = getProposalUrl(proposal.slug);

  async function copyLink() {
    await navigator.clipboard.writeText(proposalUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function nativeShare() {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    await navigator.share({
      title: `${proposal.player.name} to ${proposal.targetTeam.name}`,
      text: `${proposal.supportCount.toLocaleString("en-US")} fans are backing this move.`,
      url: proposalUrl
    });
  }

  return (
    <div className={compact ? "flex flex-wrap gap-2" : "grid gap-2 sm:grid-cols-3"}>
      <a
        href={getXIntentUrl(proposal)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-flame px-4 py-2 text-sm font-black text-bone shadow-[0_10px_20px_rgba(255,90,42,0.18)] transition hover:bg-berry"
      >
        <Send size={16} />
        Share on X
      </a>
      <a
        href={getWhatsAppUrl(proposal)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/68 px-4 py-2 text-sm font-bold text-ink transition hover:border-ink/20 hover:bg-white"
      >
        <Share2 size={16} />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={nativeShare}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/68 px-4 py-2 text-sm font-bold text-ink transition hover:border-ink/20 hover:bg-white"
      >
        <Copy size={16} />
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
