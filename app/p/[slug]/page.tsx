import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProposalCard } from "@/components/proposal-card";
import { ShareActions } from "@/components/share-actions";
import { SiteHeader } from "@/components/site-header";
import { getProposalBySlug, getProposalViews } from "@/lib/data";
import { getShareText } from "@/lib/share";

type ProposalPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getProposalViews().map((proposal) => ({ slug: proposal.slug }));
}

export function generateMetadata({ params }: ProposalPageProps): Metadata {
  const proposal = getProposalBySlug(params.slug);

  if (!proposal) {
    return {};
  }

  const title = `${proposal.player.name} to ${proposal.targetTeam.name}`;
  const description = getShareText(proposal);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [`/api/og/${proposal.slug}`]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/api/og/${proposal.slug}`]
    }
  };
}

export default function ProposalPage({ params }: ProposalPageProps) {
  const proposal = getProposalBySlug(params.slug);

  if (!proposal) {
    notFound();
  }

  return (
    <main className="min-h-screen text-ink">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="self-center">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-flame">Live transfer call</p>
          <h1 className="mt-3 font-display text-5xl font-black leading-none sm:text-7xl">
            {proposal.player.name}
          </h1>
          <p className="mt-4 text-xl font-black text-ink/76">
            Fan target: {proposal.targetTeam.name}
          </p>
          <p className="mt-2 text-base font-bold text-ink/56">
            Club watch: {proposal.player.currentTeam ?? "unverified"} · {proposal.position}
          </p>
          <div className="mt-8 max-w-xl">
            <ShareActions proposal={proposal} />
          </div>
        </div>
        <ProposalCard proposal={proposal} featured />
      </section>
    </main>
  );
}
