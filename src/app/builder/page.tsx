"use client";

import { useMemo, useState } from "react";
import { useLineup } from "@/context/lineup-context";
import { FORMATION_OPTIONS } from "@/lib/formations";
import type { Player } from "@/lib/types";
import { searchPlayers } from "@/lib/api-football";

export default function BuilderPage() {
  const { formation, setFormation, slots, setPlayerForSlot, savedLineups, saveCurrentLineup, loadSavedLineup, removeSavedLineup } =
    useLineup();
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeSlot = useMemo(() => slots.find((slot) => slot.slotId === activeSlotId), [activeSlotId, slots]);

  const onSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      setResults(await searchPlayers(query.trim()));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold">Lineup Builder</h1>
      <div className="panel flex flex-wrap items-center gap-3">
        <label htmlFor="formation">Formation</label>
        <select
          id="formation"
          className="rounded border border-slate-600 bg-slate-900 px-3 py-2"
          value={formation}
          onChange={(e) => setFormation(e.target.value as typeof formation)}
        >
          {FORMATION_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <button
          className="btn"
          onClick={() => {
            const name = window.prompt("Lineup name?")?.trim();
            if (name) saveCurrentLineup(name);
          }}
        >
          Save lineup
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((slot) => (
          <button key={slot.slotId} className="panel text-left" onClick={() => setActiveSlotId(slot.slotId)}>
            <p className="text-xs text-cyan-300">{slot.position}</p>
            {slot.player ? (
              <div className="mt-2 flex items-center gap-3">
                {slot.player.photo ? <img src={slot.player.photo} alt={slot.player.name} className="h-12 w-12 rounded-full" /> : null}
                <div>
                  <p className="font-medium">{slot.player.name}</p>
                  <p className="text-xs text-slate-400">{slot.player.club ?? "Unknown club"}</p>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-400">Click to assign player</p>
            )}
          </button>
        ))}
      </div>

      {activeSlot ? (
        <div className="panel space-y-3">
          <h2 className="text-xl font-semibold">Assign player: {activeSlot.position}</h2>
          <div className="flex gap-2" role="search">
            <input
              className="w-full rounded border border-slate-600 bg-slate-900 px-3 py-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void onSearch();
              }}
              placeholder="Search by player name"
              aria-label="Search players by name"
            />
            <button className="btn" onClick={onSearch} disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
            <button className="btn" onClick={() => setPlayerForSlot(activeSlot.slotId, undefined)}>
              Remove
            </button>
          </div>
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <div className="grid gap-2 md:grid-cols-2">
            {loading ? (
              <div className="col-span-full text-sm text-slate-400">Loading players...</div>
            ) : null}
            {results.map((player) => (
              <button
                key={player.id}
                onClick={() => setPlayerForSlot(activeSlot.slotId, player)}
                className="flex items-center gap-3 rounded border border-slate-700 p-2 text-left hover:bg-slate-800"
              >
                {player.photo ? <img src={player.photo} alt={player.name} className="h-10 w-10 rounded-full" /> : null}
                <div>
                  <p>{player.name}</p>
                  <p className="text-xs text-slate-400">{player.position ?? "N/A"}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="panel space-y-2">
        <h2 className="text-lg font-semibold">Saved lineups</h2>
        {savedLineups.length === 0 ? <p className="text-sm text-slate-400">No saved lineups yet.</p> : null}
        {savedLineups.map((lineup) => (
          <div key={lineup.id} className="flex items-center justify-between rounded border border-slate-700 px-3 py-2">
            <div>
              <p>{lineup.name}</p>
              <p className="text-xs text-slate-400">{lineup.formation}</p>
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={() => loadSavedLineup(lineup.id)}>
                Load
              </button>
              <button className="btn" onClick={() => removeSavedLineup(lineup.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
