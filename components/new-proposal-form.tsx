"use client";

import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { players, searchPlayers, teams } from "@/lib/data";

export function NewProposalForm() {
  const [playerQuery, setPlayerQuery] = useState("");
  const [selectedPlayerId, setSelectedPlayerId] = useState(players[0]?.id ?? "");
  const [selectedTeamId, setSelectedTeamId] = useState(teams[0]?.id ?? "");
  const [email, setEmail] = useState("");
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const results = useMemo(() => searchPlayers(playerQuery), [playerQuery]);
  const selectedPlayer = players.find((player) => player.id === selectedPlayerId) ?? players[0];
  const selectedTeam = teams.find((team) => team.id === selectedTeamId) ?? teams[0];

  function createProposal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreatedSlug(`${selectedPlayer.id}-${selectedTeam.id}`);
  }

  return (
    <form onSubmit={createProposal} className="grid gap-6">
      <div className="grid gap-3">
        <label className="text-sm font-black uppercase tracking-[0.18em] text-flame">Player</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input
            value={playerQuery}
            onChange={(event) => setPlayerQuery(event.target.value)}
            placeholder="Search player"
            className="min-h-12 w-full rounded-full border border-ink/10 bg-white/78 px-11 text-ink outline-none transition placeholder:text-muted focus:border-flame"
          />
        </div>
        <div className="grid gap-2">
          {results.map((player) => (
            <button
              key={player.id}
              type="button"
              onClick={() => setSelectedPlayerId(player.id)}
              className={[
                "flex min-h-12 items-center justify-between rounded-[18px] border px-4 text-left transition",
                selectedPlayerId === player.id
                  ? "border-flame bg-flame/10"
                  : "border-ink/10 bg-white/58 hover:border-ink/20 hover:bg-white/78"
              ].join(" ")}
            >
              <span>
                <span className="block font-bold">{player.name}</span>
                <span className="text-sm text-muted">{player.currentTeam ?? "unverified"} · {player.position}</span>
              </span>
              <span className="text-sm font-black text-ink/58">{player.nationality}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        <label className="text-sm font-black uppercase tracking-[0.18em] text-flame">Target team</label>
        <select
          value={selectedTeamId}
          onChange={(event) => setSelectedTeamId(event.target.value)}
          className="min-h-12 rounded-full border border-ink/10 bg-white/78 px-4 text-ink outline-none transition focus:border-flame"
        >
          {teams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.name} · {team.league}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-3">
        <label className="text-sm font-black uppercase tracking-[0.18em] text-flame">Email verification</label>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          required
          placeholder="you@example.com"
          className="min-h-12 rounded-full border border-ink/10 bg-white/78 px-4 text-ink outline-none transition placeholder:text-muted focus:border-flame"
        />
      </div>

      <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-flame px-5 font-black text-bone shadow-[0_10px_20px_rgba(255,90,42,0.18)] transition hover:bg-berry">
        Rally support
        <ArrowRight size={18} />
      </button>

      {createdSlug && (
        <div className="rounded-[18px] border border-gold/50 bg-gold/20 p-4 text-sm font-bold text-ink">
          Demo proposal ready: /p/{createdSlug}. Connect Supabase to persist new calls.
        </div>
      )}
    </form>
  );
}
