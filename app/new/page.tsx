import { NewProposalForm } from "@/components/new-proposal-form";
import { SiteHeader } from "@/components/site-header";

export default function NewProposalPage() {
  return (
    <main className="min-h-screen text-ink">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-flame">New transfer call</p>
          <h1 className="mt-3 font-display text-5xl font-black leading-none sm:text-6xl">
            Start a chant.
          </h1>
          <p className="mt-5 text-lg font-bold text-ink/68">
            Pick a player, pick the destination, verify your email, and turn the call into a shareable page.
          </p>
        </div>
        <div className="rounded-[30px] border border-ink/10 bg-bone/88 p-5 shadow-panel">
          <NewProposalForm />
        </div>
      </section>
    </main>
  );
}
