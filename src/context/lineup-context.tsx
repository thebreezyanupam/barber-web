"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getFormationSlots, FORMATION_OPTIONS } from "@/lib/formations";
import { FormationName, LineupSlot, SavedLineup } from "@/lib/types";

interface LineupContextValue {
  formation: FormationName;
  setFormation: (formation: FormationName) => void;
  slots: LineupSlot[];
  setPlayerForSlot: (slotId: string, player?: LineupSlot["player"]) => void;
  savedLineups: SavedLineup[];
  saveCurrentLineup: (name: string) => void;
  loadSavedLineup: (lineupId: string) => void;
  removeSavedLineup: (lineupId: string) => void;
}

const STORAGE_KEY = "xi-war-lineups";
const FORMATION_KEY = "xi-war-last-formation";

const LineupContext = createContext<LineupContextValue | null>(null);

export const LineupProvider = ({ children }: { children: React.ReactNode }) => {
  const [formation, setFormationState] = useState<FormationName>("4-3-3");
  const [slots, setSlots] = useState<LineupSlot[]>(() => getFormationSlots("4-3-3"));
  const [savedLineups, setSavedLineups] = useState<SavedLineup[]>([]);

  useEffect(() => {
    const savedFormation = window.localStorage.getItem(FORMATION_KEY) as FormationName | null;
    const validFormation = savedFormation && FORMATION_OPTIONS.includes(savedFormation) ? savedFormation : "4-3-3";
    setFormationState(validFormation);
    setSlots(getFormationSlots(validFormation));

    const savedData = window.localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      setSavedLineups(JSON.parse(savedData));
    }
  }, []);

  const setFormation = (nextFormation: FormationName) => {
    setFormationState(nextFormation);
    setSlots((prevSlots) =>
      getFormationSlots(nextFormation).map((slot) => {
        const existing = prevSlots.find((current) => current.slotId.endsWith(slot.slotId.split("-").pop()!));
        return { ...slot, player: existing?.player };
      }),
    );
    window.localStorage.setItem(FORMATION_KEY, nextFormation);
  };

  const setPlayerForSlot = (slotId: string, player?: LineupSlot["player"]) => {
    setSlots((prev) => prev.map((slot) => (slot.slotId === slotId ? { ...slot, player } : slot)));
  };

  const persistLineups = (lineups: SavedLineup[]) => {
    setSavedLineups(lineups);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lineups));
  };

  const saveCurrentLineup = (name: string) => {
    const newLineup: SavedLineup = {
      id: `${Date.now()}`,
      name,
      formation,
      slots,
      createdAt: new Date().toISOString(),
    };
    persistLineups([newLineup, ...savedLineups]);
  };

  const loadSavedLineup = (lineupId: string) => {
    const lineup = savedLineups.find((item) => item.id === lineupId);
    if (!lineup) return;
    setFormationState(lineup.formation);
    setSlots(lineup.slots);
    window.localStorage.setItem(FORMATION_KEY, lineup.formation);
  };

  const removeSavedLineup = (lineupId: string) => {
    persistLineups(savedLineups.filter((item) => item.id !== lineupId));
  };

  const value: LineupContextValue = {
    formation,
    setFormation,
    slots,
    setPlayerForSlot,
    savedLineups,
    saveCurrentLineup,
    loadSavedLineup,
    removeSavedLineup,
  };

  return <LineupContext.Provider value={value}>{children}</LineupContext.Provider>;
};

export const useLineup = () => {
  const context = useContext(LineupContext);
  if (!context) throw new Error("useLineup must be used inside LineupProvider");
  return context;
};
