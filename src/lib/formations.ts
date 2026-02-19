import { FormationName, Position } from "./types";

export const FORMATIONS: Record<FormationName, Position[]> = {
  "4-3-3": ["GK", "LB", "CB", "CB", "RB", "CM", "CM", "AM", "LW", "ST", "RW"],
  "4-4-2": ["GK", "LB", "CB", "CB", "RB", "LW", "CM", "CM", "RW", "ST", "ST"],
  "3-5-2": ["GK", "CB", "CB", "CB", "DM", "CM", "CM", "AM", "LW", "RW", "ST"],
};

export const FORMATION_OPTIONS = Object.keys(FORMATIONS) as FormationName[];

export const getFormationSlots = (formation: FormationName) =>
  FORMATIONS[formation].map((position, index) => ({
    slotId: `${formation}-${index}`,
    position,
  }));
