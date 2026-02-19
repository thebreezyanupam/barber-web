import test from "node:test";
import assert from "node:assert/strict";
import { getChemistryBonus, getPlayerBaseScore, getTeamScoreBreakdown } from "./scoring.ts";

test("base score falls back deterministically by player id", () => {
  const a = getPlayerBaseScore({ id: 10, name: "A" });
  const b = getPlayerBaseScore({ id: 10, name: "B" });
  assert.equal(a, b);
});

test("chemistry bonus adds club/nationality and caps at 10", () => {
  const players = [
    { id: 1, name: "A", club: "X", nationality: "N1" },
    { id: 2, name: "B", club: "X", nationality: "N1" },
    { id: 3, name: "C", club: "X", nationality: "N1" },
    { id: 4, name: "D", club: "X", nationality: "N1" },
  ];

  assert.equal(getChemistryBonus(players), 10);
});

test("team breakdown total equals base + chemistry", () => {
  const players = [
    { id: 1, name: "A", rating: 80, club: "X", nationality: "N1" },
    { id: 2, name: "B", rating: 82, club: "X", nationality: "N2" },
  ];

  const result = getTeamScoreBreakdown(players);
  assert.equal(result.total, result.totalBase + result.chemistry);
});
