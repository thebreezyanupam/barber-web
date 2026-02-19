export type Position =
  | "GK"
  | "LB"
  | "CB"
  | "RB"
  | "DM"
  | "CM"
  | "AM"
  | "LW"
  | "RW"
  | "ST";

export type FormationName = "4-3-3" | "4-4-2" | "3-5-2";

export interface Player {
  id: number;
  name: string;
  age?: number;
  photo?: string;
  nationality?: string;
  club?: string;
  position?: string;
  rating?: number;
}

export interface LineupSlot {
  slotId: string;
  position: Position;
  player?: Player;
}

export interface SavedLineup {
  id: string;
  name: string;
  formation: FormationName;
  slots: LineupSlot[];
  createdAt: string;
}

export interface ScoredPlayer {
  player: Player;
  baseScore: number;
  chemistryBonus: number;
}

export interface TeamScoreBreakdown {
  totalBase: number;
  chemistry: number;
  total: number;
  players: ScoredPlayer[];
}
