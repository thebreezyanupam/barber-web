"use client";

import { useEffect, useMemo, useState } from "react";
import { getFormationSlots } from "@/lib/formations";
import { getPlayersByApproxPosition } from "@/lib/api-football";
import type { Player } from "@/lib/types";
import { getTeamScoreBreakdown } from "@/lib/scoring";

type Mode = "hotseat" | "cpu";

const positionCache = new Map<string, Player[]>();

export default function WarPage() {
  const slots = useMemo(() => getFormationSlots("4-3-3"), []);
  const [mode, setMode] = useState<Mode>("cpu");
  const [candidates, setCandidates] = useState<Record<string, Player[]>>({});
  const [teamA, setTeamA] = useState<Record<string, Player>>({});
  const [teamB, setTeamB] = useState<Record<string, Player>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const entries = await Promise.all(
          slots.map(async (slot) => {
            const key = `${slot.position}`;
            if (!positionCache.has(key)) {
              positionCache.set(key, await getPlayersByApproxPosition(slot.position));
            }
            return [slot.slotId, (positionCache.get(key) ?? []).slice(0, 4)] as const;
          }),
        );

        const next: Record<string, Player[]> = {};
        entries.forEach(([slotId, players]) => {
          next[slotId] = players;
        });
        setCandidates(next);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load players");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [slots]);

  const allSelected = slots.every((slot) => teamA[slot.slotId] && teamB[slot.slotId]);
  const result = allSelected
    ? {
        a: getTeamScoreBreakdown(slots.map((slot) => teamA[slot.slotId])),
        b: getTeamScoreBreakdown(slots.map((slot) => teamB[slot.slotId])),
      }
    : null;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Playing XI War</h1>
        <select className="rounded border border-slate-600 bg-slate-900 px-3 py-2" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
          <option value="cpu">User vs CPU</option>
          <option value="hotseat">Hotseat User vs User</option>
        </select>
      </div>

      {loading ? <p className="panel" aria-live="polite">Loading candidates...</p> : null}
      {error ? <p className="panel text-red-400">{error}</p> : null}

      {!loading && !error ? (
        <div className="space-y-3">
          {slots.map((slot) => {
            const options = candidates[slot.slotId] ?? [];
            return (
              <div key={slot.slotId} className="panel">
                <h2 className="mb-2 font-semibold">{slot.position}</h2>
                <div className="grid gap-2 md:grid-cols-4">
                  {options.map((player) => (
                    <button
                      key={player.id}
                      className="rounded border border-slate-700 p-2 text-left hover:bg-slate-800"
                      onClick={() => {
                        setTeamA((prev) => ({ ...prev, [slot.slotId]: player }));
                        if (mode === "cpu") {
                          const pool = options.filter((candidate) => candidate.id !== player.id);
                          const random = pool[Math.floor(Math.random() * pool.length)] ?? player;
                          setTeamB((prev) => ({ ...prev, [slot.slotId]: random }));
                        }
                      }}
                    >
                      <p className="font-medium">{player.name}</p>
                      <p className="text-xs text-slate-400">{player.club ?? "Unknown club"}</p>
                    </button>
                  ))}
                </div>

                {mode === "hotseat" ? (
                  <div className="mt-3 grid gap-2 md:grid-cols-4">
                    {options.map((player) => (
                      <button
                        key={`${player.id}-b`}
                        className="rounded border border-slate-700 p-2 text-left hover:bg-slate-800"
                        onClick={() => setTeamB((prev) => ({ ...prev, [slot.slotId]: player }))}
                      >
                        Team B: {player.name}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      {result ? (
        <div className="panel space-y-4">
          <h2 className="text-xl font-semibold">Results</h2>
          <p className="text-lg font-semibold text-cyan-300">
            Winner: {result.a.total === result.b.total ? "Draw" : result.a.total > result.b.total ? "Team A" : "Team B"}
          </p>
          <p>
            Team A: {result.a.total} ({result.a.totalBase} + chem {result.a.chemistry}) | Team B: {result.b.total} ({result.b.totalBase}
            + chem {result.b.chemistry})
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {["A", "B"].map((team) => {
              const data = team === "A" ? result.a : result.b;
              return (
                <table key={team} className="w-full text-sm">
                  <caption className="mb-1 text-left text-base font-semibold">Team {team} breakdown</caption>
                  <thead>
                    <tr className="text-slate-400">
                      <th className="text-left">Player</th>
                      <th>Base</th>
                      <th>Chem*</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.players.map((row) => (
                      <tr key={`${team}-${row.player.id}`}>
                        <td>{row.player.name}</td>
                        <td className="text-center">{row.baseScore}</td>
                        <td className="text-center">{row.chemistryBonus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })}
          </div>
          <p className="text-xs text-slate-400">*Chem contribution is proportional and capped at +10 team chemistry.</p>
        </div>
      ) : null}
    </section>
  );
}
