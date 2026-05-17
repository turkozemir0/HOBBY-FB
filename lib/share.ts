import type { ProposalView } from "@/lib/types";

export function getProposalUrl(slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fancall.io";
  return `${baseUrl}/p/${slug}`;
}

export function getShareText(proposal: ProposalView) {
  return `${proposal.supportCount.toLocaleString("en-US")} fans are calling ${proposal.player.name} to ${proposal.targetTeam.name}. Back the hype.`;
}

export function getXIntentUrl(proposal: ProposalView) {
  const url = getProposalUrl(proposal.slug);
  const text = getShareText(proposal);
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
}

export function getWhatsAppUrl(proposal: ProposalView) {
  const url = getProposalUrl(proposal.slug);
  return `https://wa.me/?text=${encodeURIComponent(`${getShareText(proposal)} ${url}`)}`;
}
