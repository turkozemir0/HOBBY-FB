export type HypeLevel = "normal" | "single" | "double" | "triple" | "on_fire";

export type Player = {
  id: string;
  name: string;
  nationality: string;
  currentTeam: string | null;
  currentLeague: string | null;
  position: string;
  aliases: string[];
};

export type Team = {
  id: string;
  name: string;
  shortName: string;
  league: string;
  country: string;
  primaryColor: string;
  secondaryColor: string;
};

export type Proposal = {
  id: string;
  slug: string;
  playerId: string;
  targetTeamId: string;
  position: string;
  supportCount: number;
  approvalRate: number;
  createdAt: string;
  proposedBy: string | null;
  isSeed: boolean;
};

export type ProposalView = Proposal & {
  player: Player;
  targetTeam: Team;
  hypeLevel: HypeLevel;
};
