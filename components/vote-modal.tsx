"use client";

import { X } from "lucide-react";
import { FormEvent, useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase";
import type { ProposalView } from "@/lib/types";
import { ShareActions } from "@/components/share-actions";

type VoteModalProps = {
  proposal: ProposalView;
  onClose: () => void;
  onVoted: () => void;
};

export function VoteModal({ proposal, onClose, onVoted }: VoteModalProps) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code" | "shared">("email");
  const [status, setStatus] = useState<string | null>(null);

  async function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createBrowserSupabaseClient();

    if (supabase) {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: true }
      });
      if (error) {
        setStatus(error.message);
        return;
      }
    }

    setStatus(supabase ? "Code sent. Check your inbox." : "Demo mode: enter any 4 digits.");
    setStep("code");
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createBrowserSupabaseClient();

    if (supabase) {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: "email"
      });
      if (error) {
        setStatus(error.message);
        return;
      }
    }

    onVoted();
    setStep("shared");
    setStatus("Vote counted.");
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-ink/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-6">
      <div className="w-full max-w-lg rounded-t-[30px] bg-bone p-5 text-ink shadow-panel sm:rounded-[30px]">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-flame">Support call</p>
            <h2 className="mt-1 font-display text-2xl font-black">
              {proposal.player.name} to {proposal.targetTeam.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink/70 hover:border-ink/25"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {step === "email" && (
          <form onSubmit={requestCode} className="grid gap-3">
            <label className="grid gap-2 text-sm font-bold text-ink/72">
              Email
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                required
                placeholder="you@example.com"
                className="min-h-12 rounded-full border border-ink/10 bg-white/78 px-4 text-ink outline-none transition placeholder:text-muted focus:border-flame"
              />
            </label>
            <button className="min-h-12 rounded-full bg-flame px-4 font-black text-bone transition hover:bg-berry">
              Send code
            </button>
          </form>
        )}

        {step === "code" && (
          <form onSubmit={verifyCode} className="grid gap-3">
            <label className="grid gap-2 text-sm font-bold text-ink/72">
              Verification code
              <input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                inputMode="numeric"
                minLength={4}
                required
                placeholder="1234"
                className="min-h-12 rounded-full border border-ink/10 bg-white/78 px-4 text-ink outline-none transition placeholder:text-muted focus:border-flame"
              />
            </label>
            <button className="min-h-12 rounded-full bg-flame px-4 font-black text-bone transition hover:bg-berry">
              Count my vote
            </button>
          </form>
        )}

        {step === "shared" && (
          <div className="grid gap-4">
            <p className="text-ink/72">Your vote is in. Push the call into the timeline.</p>
            <ShareActions proposal={proposal} />
          </div>
        )}

        {status && <p className="mt-4 text-sm text-muted">{status}</p>}
      </div>
    </div>
  );
}
