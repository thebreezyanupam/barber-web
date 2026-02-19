import type { Player, TeamScoreBreakdown } from "./types.ts";

const hashToRating = (id: number) => 60 + (Math.abs(id * 9301 + 49297) % 31);

export const getPlayerBaseScore = (player: Player) => {
  if (typeof player.rating === "number" && Number.isFinite(player.rating)) {
    return Math.round(player.rating);
  }

  return hashToRating(player.id);
};

export const getChemistryBonus = (players: Player[]) => {
  let chemistry = 0;

  for (let i = 0; i < players.length; i += 1) {
    for (let j = i + 1; j < players.length; j += 1) {
      if (players[i].club && players[j].club && players[i].club === players[j].club) chemistry += 2;
      if (
        players[i].nationality &&
        players[j].nationality &&
        players[i].nationality === players[j].nationality
      )
        chemistry += 1;
    }
  }

  return Math.min(chemistry, 10);
};

export const getTeamScoreBreakdown = (players: Player[]): TeamScoreBreakdown => {
  const chemistry = getChemistryBonus(players);
  const baseScores = players.map((player) => ({ player, baseScore: getPlayerBaseScore(player), chemistryBonus: 0 }));

  const pairBonuses: number[] = new Array(players.length).fill(0);
  for (let i = 0; i < players.length; i += 1) {
    for (let j = i + 1; j < players.length; j += 1) {
      let pair = 0;
      if (players[i].club && players[j].club && players[i].club === players[j].club) pair += 2;
      if (
        players[i].nationality &&
        players[j].nationality &&
        players[i].nationality === players[j].nationality
      )
        pair += 1;
      pairBonuses[i] += pair;
      pairBonuses[j] += pair;
    }
  }

  const rawBonusTotal = pairBonuses.reduce((a, b) => a + b, 0);
  const scale = rawBonusTotal > 0 ? chemistry / rawBonusTotal : 0;

  const playersWithChem = baseScores.map((row, index) => ({
    ...row,
    chemistryBonus: Number((pairBonuses[index] * scale).toFixed(2)),
  }));

  const totalBase = playersWithChem.reduce((sum, row) => sum + row.baseScore, 0);

  return {
    players: playersWithChem,
    totalBase,
    chemistry,
    total: totalBase + chemistry,
  };
};
