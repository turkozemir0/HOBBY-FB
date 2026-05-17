import { getHypeLevel } from "@/lib/hype";
import type { Player, Proposal, ProposalView, Team } from "@/lib/types";

export const teams: Team[] = [
  { id: "arsenal", name: "Arsenal", shortName: "ARS", league: "Premier League", country: "GB", primaryColor: "#EF0107", secondaryColor: "#FFFFFF" },
  { id: "barcelona", name: "Barcelona", shortName: "BAR", league: "La Liga", country: "ES", primaryColor: "#A50044", secondaryColor: "#004D98" },
  { id: "besiktas", name: "Besiktas", shortName: "BJK", league: "Super Lig", country: "TR", primaryColor: "#000000", secondaryColor: "#FFFFFF" },
  { id: "chelsea", name: "Chelsea", shortName: "CHE", league: "Premier League", country: "GB", primaryColor: "#034694", secondaryColor: "#FFFFFF" },
  { id: "fenerbahce", name: "Fenerbahce", shortName: "FB", league: "Super Lig", country: "TR", primaryColor: "#002D72", secondaryColor: "#FFED00" },
  { id: "galatasaray", name: "Galatasaray", shortName: "GS", league: "Super Lig", country: "TR", primaryColor: "#A90432", secondaryColor: "#FDB912" },
  { id: "inter-miami", name: "Inter Miami", shortName: "MIA", league: "MLS", country: "US", primaryColor: "#F7B5CD", secondaryColor: "#111111" },
  { id: "liverpool", name: "Liverpool", shortName: "LIV", league: "Premier League", country: "GB", primaryColor: "#C8102E", secondaryColor: "#00B2A9" },
  { id: "manchester-united", name: "Manchester United", shortName: "MUN", league: "Premier League", country: "GB", primaryColor: "#DA291C", secondaryColor: "#FBE122" },
  { id: "real-madrid", name: "Real Madrid", shortName: "RMA", league: "La Liga", country: "ES", primaryColor: "#FFFFFF", secondaryColor: "#FEBE10" },
  { id: "manchester-city", name: "Manchester City", shortName: "MCI", league: "Premier League", country: "GB", primaryColor: "#6CABDD", secondaryColor: "#1C2C5B" },
  { id: "psg", name: "Paris Saint-Germain", shortName: "PSG", league: "Ligue 1", country: "FR", primaryColor: "#004170", secondaryColor: "#DA291C" },
  { id: "bayern-munich", name: "Bayern Munich", shortName: "BAY", league: "Bundesliga", country: "DE", primaryColor: "#DC052D", secondaryColor: "#0066B2" },
  { id: "borussia-dortmund", name: "Borussia Dortmund", shortName: "BVB", league: "Bundesliga", country: "DE", primaryColor: "#FDE100", secondaryColor: "#000000" },
  { id: "juventus", name: "Juventus", shortName: "JUV", league: "Serie A", country: "IT", primaryColor: "#000000", secondaryColor: "#FFFFFF" },
  { id: "ac-milan", name: "AC Milan", shortName: "MIL", league: "Serie A", country: "IT", primaryColor: "#FB090B", secondaryColor: "#000000" },
  { id: "inter", name: "Inter", shortName: "INT", league: "Serie A", country: "IT", primaryColor: "#0068A8", secondaryColor: "#000000" },
  { id: "napoli", name: "Napoli", shortName: "NAP", league: "Serie A", country: "IT", primaryColor: "#12A0D7", secondaryColor: "#FFFFFF" },
  { id: "roma", name: "Roma", shortName: "ROM", league: "Serie A", country: "IT", primaryColor: "#8E1F2F", secondaryColor: "#F0BC42" },
  { id: "tottenham", name: "Tottenham", shortName: "TOT", league: "Premier League", country: "GB", primaryColor: "#132257", secondaryColor: "#FFFFFF" },
  { id: "newcastle", name: "Newcastle United", shortName: "NEW", league: "Premier League", country: "GB", primaryColor: "#241F20", secondaryColor: "#FFFFFF" },
  { id: "atletico-madrid", name: "Atletico Madrid", shortName: "ATM", league: "La Liga", country: "ES", primaryColor: "#CB3524", secondaryColor: "#272E61" },
  { id: "benfica", name: "Benfica", shortName: "BEN", league: "Primeira Liga", country: "PT", primaryColor: "#E83030", secondaryColor: "#FFFFFF" },
  { id: "sporting-cp", name: "Sporting CP", shortName: "SCP", league: "Primeira Liga", country: "PT", primaryColor: "#00843D", secondaryColor: "#FFFFFF" },
  { id: "ajax", name: "Ajax", shortName: "AJA", league: "Eredivisie", country: "NL", primaryColor: "#D2122E", secondaryColor: "#FFFFFF" },
  { id: "marseille", name: "Marseille", shortName: "OM", league: "Ligue 1", country: "FR", primaryColor: "#2FAEE0", secondaryColor: "#FFFFFF" },
  { id: "al-hilal", name: "Al Hilal", shortName: "HIL", league: "Saudi Pro League", country: "SA", primaryColor: "#005BAB", secondaryColor: "#FFFFFF" },
  { id: "al-nassr", name: "Al Nassr", shortName: "NAS", league: "Saudi Pro League", country: "SA", primaryColor: "#F7D000", secondaryColor: "#1F3F8B" }
];

export const players: Player[] = [
  { id: "victor-osimhen", name: "Victor Osimhen", nationality: "NG", currentTeam: "Napoli", currentLeague: "Serie A", position: "Forward", aliases: ["osimhen", "victor"] },
  { id: "florian-wirtz", name: "Florian Wirtz", nationality: "DE", currentTeam: "Bayer Leverkusen", currentLeague: "Bundesliga", position: "Midfielder", aliases: ["wirtz"] },
  { id: "khvicha-kvaratskhelia", name: "Khvicha Kvaratskhelia", nationality: "GE", currentTeam: "Paris Saint-Germain", currentLeague: "Ligue 1", position: "Winger", aliases: ["kvara", "khvicha"] },
  { id: "rodrygo", name: "Rodrygo", nationality: "BR", currentTeam: "Real Madrid", currentLeague: "La Liga", position: "Winger", aliases: ["rodrygo goes"] },
  { id: "rafael-leao", name: "Rafael Leao", nationality: "PT", currentTeam: "AC Milan", currentLeague: "Serie A", position: "Winger", aliases: ["leao", "rafa"] },
  { id: "leroy-sane", name: "Leroy Sane", nationality: "DE", currentTeam: "Bayern Munich", currentLeague: "Bundesliga", position: "Winger", aliases: ["sane"] },
  { id: "jonathan-david", name: "Jonathan David", nationality: "CA", currentTeam: "Lille", currentLeague: "Ligue 1", position: "Forward", aliases: ["david"] },
  { id: "xavi-simons", name: "Xavi Simons", nationality: "NL", currentTeam: "RB Leipzig", currentLeague: "Bundesliga", position: "Midfielder", aliases: ["simons"] },
  { id: "neymar-jr", name: "Neymar Jr.", nationality: "BR", currentTeam: "Santos", currentLeague: "Brasileirao", position: "Forward", aliases: ["neymar"] },
  { id: "alphonso-davies", name: "Alphonso Davies", nationality: "CA", currentTeam: "Bayern Munich", currentLeague: "Bundesliga", position: "Defender", aliases: ["davies"] },
  { id: "dusan-vlahovic", name: "Dusan Vlahovic", nationality: "RS", currentTeam: "Juventus", currentLeague: "Serie A", position: "Forward", aliases: ["vlahovic"] },
  { id: "mohamed-salah", name: "Mohamed Salah", nationality: "EG", currentTeam: "Liverpool", currentLeague: "Premier League", position: "Forward", aliases: ["salah"] },
  { id: "erling-haaland", name: "Erling Haaland", nationality: "NO", currentTeam: "Manchester City", currentLeague: "Premier League", position: "Forward", aliases: ["haaland", "erling"] },
  { id: "vinicius-jr", name: "Vinicius Jr.", nationality: "BR", currentTeam: "Real Madrid", currentLeague: "La Liga", position: "Winger", aliases: ["vini", "vinicius"] },
  { id: "jude-bellingham", name: "Jude Bellingham", nationality: "GB", currentTeam: "Real Madrid", currentLeague: "La Liga", position: "Midfielder", aliases: ["bellingham", "jude"] },
  { id: "kylian-mbappe", name: "Kylian Mbappe", nationality: "FR", currentTeam: "Real Madrid", currentLeague: "La Liga", position: "Forward", aliases: ["mbappe", "kylian"] },
  { id: "jamal-musiala", name: "Jamal Musiala", nationality: "DE", currentTeam: "Bayern Munich", currentLeague: "Bundesliga", position: "Midfielder", aliases: ["musiala"] },
  { id: "bukayo-saka", name: "Bukayo Saka", nationality: "GB", currentTeam: "Arsenal", currentLeague: "Premier League", position: "Winger", aliases: ["saka"] },
  { id: "lamine-yamal", name: "Lamine Yamal", nationality: "ES", currentTeam: "Barcelona", currentLeague: "La Liga", position: "Winger", aliases: ["yamal", "lamine"] },
  { id: "cole-palmer", name: "Cole Palmer", nationality: "GB", currentTeam: "Chelsea", currentLeague: "Premier League", position: "Midfielder", aliases: ["palmer"] },
  { id: "alexander-isak", name: "Alexander Isak", nationality: "SE", currentTeam: "Newcastle United", currentLeague: "Premier League", position: "Forward", aliases: ["isak"] },
  { id: "viktor-gyokeres", name: "Viktor Gyokeres", nationality: "SE", currentTeam: "Sporting CP", currentLeague: "Primeira Liga", position: "Forward", aliases: ["gyokeres", "viktor"] },
  { id: "nico-williams", name: "Nico Williams", nationality: "ES", currentTeam: "Athletic Club", currentLeague: "La Liga", position: "Winger", aliases: ["nico"] },
  { id: "kevin-de-bruyne", name: "Kevin De Bruyne", nationality: "BE", currentTeam: "Manchester City", currentLeague: "Premier League", position: "Midfielder", aliases: ["kdb", "de bruyne"] },
  { id: "lionel-messi", name: "Lionel Messi", nationality: "AR", currentTeam: "Inter Miami", currentLeague: "MLS", position: "Forward", aliases: ["messi", "leo"] },
  { id: "cristiano-ronaldo", name: "Cristiano Ronaldo", nationality: "PT", currentTeam: "Al Nassr", currentLeague: "Saudi Pro League", position: "Forward", aliases: ["ronaldo", "cr7"] },
  { id: "harry-kane", name: "Harry Kane", nationality: "GB", currentTeam: "Bayern Munich", currentLeague: "Bundesliga", position: "Forward", aliases: ["kane"] },
  { id: "frenkie-de-jong", name: "Frenkie de Jong", nationality: "NL", currentTeam: "Barcelona", currentLeague: "La Liga", position: "Midfielder", aliases: ["de jong", "frenkie"] },
  { id: "enzo-fernandez", name: "Enzo Fernandez", nationality: "AR", currentTeam: "Chelsea", currentLeague: "Premier League", position: "Midfielder", aliases: ["enzo"] },
  { id: "bruno-fernandes", name: "Bruno Fernandes", nationality: "PT", currentTeam: "Manchester United", currentLeague: "Premier League", position: "Midfielder", aliases: ["bruno"] },
  { id: "marcus-rashford", name: "Marcus Rashford", nationality: "GB", currentTeam: "Manchester United", currentLeague: "Premier League", position: "Forward", aliases: ["rashford"] },
  { id: "alejandro-garnacho", name: "Alejandro Garnacho", nationality: "AR", currentTeam: "Manchester United", currentLeague: "Premier League", position: "Winger", aliases: ["garnacho"] },
  { id: "mike-maignan", name: "Mike Maignan", nationality: "FR", currentTeam: "AC Milan", currentLeague: "Serie A", position: "Goalkeeper", aliases: ["maignan"] },
  { id: "josko-gvardiol", name: "Josko Gvardiol", nationality: "HR", currentTeam: "Manchester City", currentLeague: "Premier League", position: "Defender", aliases: ["gvardiol"] },
  { id: "martin-odegaard", name: "Martin Odegaard", nationality: "NO", currentTeam: "Arsenal", currentLeague: "Premier League", position: "Midfielder", aliases: ["odegaard"] },
  { id: "pedri", name: "Pedri", nationality: "ES", currentTeam: "Barcelona", currentLeague: "La Liga", position: "Midfielder", aliases: ["pedri"] },
  { id: "gavi", name: "Gavi", nationality: "ES", currentTeam: "Barcelona", currentLeague: "La Liga", position: "Midfielder", aliases: ["gavi"] },
  { id: "lautaro-martinez", name: "Lautaro Martinez", nationality: "AR", currentTeam: "Inter", currentLeague: "Serie A", position: "Forward", aliases: ["lautaro"] },
  { id: "benjamin-sesko", name: "Benjamin Sesko", nationality: "SI", currentTeam: "RB Leipzig", currentLeague: "Bundesliga", position: "Forward", aliases: ["sesko"] },
  { id: "joao-neves", name: "Joao Neves", nationality: "PT", currentTeam: "Paris Saint-Germain", currentLeague: "Ligue 1", position: "Midfielder", aliases: ["neves"] }
];

export const proposals: Proposal[] = [
  { id: "1", slug: "victor-osimhen-chelsea", playerId: "victor-osimhen", targetTeamId: "chelsea", position: "Forward", supportCount: 2847, approvalRate: 87, createdAt: "2026-05-15", proposedBy: "transferpulse", isSeed: true },
  { id: "2", slug: "florian-wirtz-liverpool", playerId: "florian-wirtz", targetTeamId: "liverpool", position: "Midfielder", supportCount: 2631, approvalRate: 82, createdAt: "2026-05-14", proposedBy: "kopwatch", isSeed: true },
  { id: "3", slug: "rodrygo-arsenal", playerId: "rodrygo", targetTeamId: "arsenal", position: "Winger", supportCount: 2514, approvalRate: 79, createdAt: "2026-05-13", proposedBy: "northbank", isSeed: true },
  { id: "4", slug: "rafael-leao-barcelona", playerId: "rafael-leao", targetTeamId: "barcelona", position: "Winger", supportCount: 1742, approvalRate: 76, createdAt: "2026-05-12", proposedBy: null, isSeed: true },
  { id: "5", slug: "leroy-sane-fenerbahce", playerId: "leroy-sane", targetTeamId: "fenerbahce", position: "Winger", supportCount: 1265, approvalRate: 91, createdAt: "2026-05-11", proposedBy: "kadikoycalls", isSeed: true },
  { id: "6", slug: "jonathan-david-manchester-united", playerId: "jonathan-david", targetTeamId: "manchester-united", position: "Forward", supportCount: 946, approvalRate: 71, createdAt: "2026-05-10", proposedBy: "redline", isSeed: true },
  { id: "7", slug: "xavi-simons-arsenal", playerId: "xavi-simons", targetTeamId: "arsenal", position: "Midfielder", supportCount: 712, approvalRate: 74, createdAt: "2026-05-10", proposedBy: "gunnerdata", isSeed: true },
  { id: "8", slug: "neymar-jr-besiktas", playerId: "neymar-jr", targetTeamId: "besiktas", position: "Forward", supportCount: 681, approvalRate: 68, createdAt: "2026-05-09", proposedBy: "blackeagle", isSeed: true },
  { id: "9", slug: "alphonso-davies-real-madrid", playerId: "alphonso-davies", targetTeamId: "real-madrid", position: "Defender", supportCount: 522, approvalRate: 83, createdAt: "2026-05-08", proposedBy: null, isSeed: true },
  { id: "10", slug: "dusan-vlahovic-galatasaray", playerId: "dusan-vlahovic", targetTeamId: "galatasaray", position: "Forward", supportCount: 388, approvalRate: 77, createdAt: "2026-05-07", proposedBy: "ultrascout", isSeed: true },
  { id: "11", slug: "mohamed-salah-inter-miami", playerId: "mohamed-salah", targetTeamId: "inter-miami", position: "Forward", supportCount: 241, approvalRate: 66, createdAt: "2026-05-06", proposedBy: "southbeachfc", isSeed: true },
  { id: "12", slug: "khvicha-kvaratskhelia-manchester-united", playerId: "khvicha-kvaratskhelia", targetTeamId: "manchester-united", position: "Winger", supportCount: 135, approvalRate: 72, createdAt: "2026-05-06", proposedBy: "wingwatch", isSeed: true },
  { id: "13", slug: "erling-haaland-real-madrid", playerId: "erling-haaland", targetTeamId: "real-madrid", position: "Forward", supportCount: 3912, approvalRate: 89, createdAt: "2026-05-16", proposedBy: "galacticall", isSeed: true },
  { id: "14", slug: "vinicius-jr-manchester-city", playerId: "vinicius-jr", targetTeamId: "manchester-city", position: "Winger", supportCount: 3448, approvalRate: 73, createdAt: "2026-05-16", proposedBy: "chaosball", isSeed: true },
  { id: "15", slug: "lamine-yamal-psg", playerId: "lamine-yamal", targetTeamId: "psg", position: "Winger", supportCount: 3186, approvalRate: 64, createdAt: "2026-05-16", proposedBy: "starwatch", isSeed: true },
  { id: "16", slug: "jude-bellingham-manchester-city", playerId: "jude-bellingham", targetTeamId: "manchester-city", position: "Midfielder", supportCount: 2994, approvalRate: 69, createdAt: "2026-05-16", proposedBy: "midfieldlab", isSeed: true },
  { id: "17", slug: "kylian-mbappe-liverpool", playerId: "kylian-mbappe", targetTeamId: "liverpool", position: "Forward", supportCount: 2860, approvalRate: 71, createdAt: "2026-05-16", proposedBy: "anfieldcall", isSeed: true },
  { id: "18", slug: "jamal-musiala-real-madrid", playerId: "jamal-musiala", targetTeamId: "real-madrid", position: "Midfielder", supportCount: 2440, approvalRate: 81, createdAt: "2026-05-15", proposedBy: "futureten", isSeed: true },
  { id: "19", slug: "bukayo-saka-barcelona", playerId: "bukayo-saka", targetTeamId: "barcelona", position: "Winger", supportCount: 2186, approvalRate: 78, createdAt: "2026-05-15", proposedBy: "touchline", isSeed: true },
  { id: "20", slug: "cole-palmer-real-madrid", playerId: "cole-palmer", targetTeamId: "real-madrid", position: "Midfielder", supportCount: 2034, approvalRate: 75, createdAt: "2026-05-15", proposedBy: "coldclub", isSeed: true },
  { id: "21", slug: "alexander-isak-arsenal", playerId: "alexander-isak", targetTeamId: "arsenal", position: "Forward", supportCount: 1988, approvalRate: 86, createdAt: "2026-05-15", proposedBy: "northlondon", isSeed: true },
  { id: "22", slug: "viktor-gyokeres-chelsea", playerId: "viktor-gyokeres", targetTeamId: "chelsea", position: "Forward", supportCount: 1861, approvalRate: 79, createdAt: "2026-05-14", proposedBy: "boxoffice9", isSeed: true },
  { id: "23", slug: "nico-williams-barcelona", playerId: "nico-williams", targetTeamId: "barcelona", position: "Winger", supportCount: 1704, approvalRate: 84, createdAt: "2026-05-14", proposedBy: "wideleft", isSeed: true },
  { id: "24", slug: "kevin-de-bruyne-al-nassr", playerId: "kevin-de-bruyne", targetTeamId: "al-nassr", position: "Midfielder", supportCount: 1598, approvalRate: 62, createdAt: "2026-05-14", proposedBy: "finalpass", isSeed: true },
  { id: "25", slug: "lionel-messi-barcelona", playerId: "lionel-messi", targetTeamId: "barcelona", position: "Forward", supportCount: 1511, approvalRate: 92, createdAt: "2026-05-14", proposedBy: "lastdance", isSeed: true },
  { id: "26", slug: "cristiano-ronaldo-sporting-cp", playerId: "cristiano-ronaldo", targetTeamId: "sporting-cp", position: "Forward", supportCount: 1479, approvalRate: 90, createdAt: "2026-05-14", proposedBy: "homecoming", isSeed: true },
  { id: "27", slug: "harry-kane-tottenham", playerId: "harry-kane", targetTeamId: "tottenham", position: "Forward", supportCount: 1320, approvalRate: 88, createdAt: "2026-05-13", proposedBy: "spurscall", isSeed: true },
  { id: "28", slug: "frenkie-de-jong-manchester-united", playerId: "frenkie-de-jong", targetTeamId: "manchester-united", position: "Midfielder", supportCount: 1218, approvalRate: 67, createdAt: "2026-05-13", proposedBy: "sagawatch", isSeed: true },
  { id: "29", slug: "enzo-fernandez-atletico-madrid", playerId: "enzo-fernandez", targetTeamId: "atletico-madrid", position: "Midfielder", supportCount: 1044, approvalRate: 70, createdAt: "2026-05-13", proposedBy: "pressresist", isSeed: true },
  { id: "30", slug: "bruno-fernandes-al-hilal", playerId: "bruno-fernandes", targetTeamId: "al-hilal", position: "Midfielder", supportCount: 986, approvalRate: 58, createdAt: "2026-05-12", proposedBy: "bigcontract", isSeed: true },
  { id: "31", slug: "marcus-rashford-psg", playerId: "marcus-rashford", targetTeamId: "psg", position: "Forward", supportCount: 852, approvalRate: 63, createdAt: "2026-05-12", proposedBy: "leftlane", isSeed: true },
  { id: "32", slug: "alejandro-garnacho-juventus", playerId: "alejandro-garnacho", targetTeamId: "juventus", position: "Winger", supportCount: 814, approvalRate: 68, createdAt: "2026-05-12", proposedBy: "nextseven", isSeed: true },
  { id: "33", slug: "mike-maignan-chelsea", playerId: "mike-maignan", targetTeamId: "chelsea", position: "Goalkeeper", supportCount: 734, approvalRate: 73, createdAt: "2026-05-12", proposedBy: "keepercall", isSeed: true },
  { id: "34", slug: "josko-gvardiol-real-madrid", playerId: "josko-gvardiol", targetTeamId: "real-madrid", position: "Defender", supportCount: 701, approvalRate: 72, createdAt: "2026-05-11", proposedBy: "backline", isSeed: true },
  { id: "35", slug: "martin-odegaard-psg", playerId: "martin-odegaard", targetTeamId: "psg", position: "Midfielder", supportCount: 642, approvalRate: 60, createdAt: "2026-05-11", proposedBy: "tempo10", isSeed: true },
  { id: "36", slug: "pedri-bayern-munich", playerId: "pedri", targetTeamId: "bayern-munich", position: "Midfielder", supportCount: 590, approvalRate: 65, createdAt: "2026-05-11", proposedBy: "pressproof", isSeed: true },
  { id: "37", slug: "gavi-liverpool", playerId: "gavi", targetTeamId: "liverpool", position: "Midfielder", supportCount: 532, approvalRate: 69, createdAt: "2026-05-11", proposedBy: "redengine", isSeed: true },
  { id: "38", slug: "lautaro-martinez-barcelona", playerId: "lautaro-martinez", targetTeamId: "barcelona", position: "Forward", supportCount: 487, approvalRate: 76, createdAt: "2026-05-10", proposedBy: "nueve", isSeed: true },
  { id: "39", slug: "benjamin-sesko-arsenal", playerId: "benjamin-sesko", targetTeamId: "arsenal", position: "Forward", supportCount: 438, approvalRate: 74, createdAt: "2026-05-10", proposedBy: "tallnine", isSeed: true },
  { id: "40", slug: "joao-neves-manchester-united", playerId: "joao-neves", targetTeamId: "manchester-united", position: "Midfielder", supportCount: 391, approvalRate: 71, createdAt: "2026-05-10", proposedBy: "enginehunt", isSeed: true }
];

export function getProposalViews(): ProposalView[] {
  return proposals.map((proposal) => {
    const player = players.find((item) => item.id === proposal.playerId);
    const targetTeam = teams.find((item) => item.id === proposal.targetTeamId);

    if (!player || !targetTeam) {
      throw new Error(`Invalid seed proposal: ${proposal.slug}`);
    }

    return {
      ...proposal,
      player,
      targetTeam,
      hypeLevel: getHypeLevel(proposal.supportCount)
    };
  });
}

export function getProposalBySlug(slug: string) {
  return getProposalViews().find((proposal) => proposal.slug === slug);
}

export function searchPlayers(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return players.slice(0, 8);

  return players
    .filter((player) => {
      const haystack = [player.name, player.currentTeam, player.currentLeague, player.position, ...player.aliases]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    })
    .slice(0, 8);
}
