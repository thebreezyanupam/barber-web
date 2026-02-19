import { Player } from "./types";

interface ApiPlayerResponse {
  player: {
    id: number;
    name: string;
    age?: number;
    photo?: string;
    nationality?: string;
  };
  statistics?: Array<{
    team?: { name?: string };
    games?: { position?: string; rating?: string };
  }>;
}

const mapPlayer = (row: ApiPlayerResponse): Player => ({
  id: row.player.id,
  name: row.player.name,
  age: row.player.age,
  photo: row.player.photo,
  nationality: row.player.nationality,
  club: row.statistics?.[0]?.team?.name,
  position: row.statistics?.[0]?.games?.position,
  rating: row.statistics?.[0]?.games?.rating ? Number(row.statistics[0].games?.rating) : undefined,
});

export const searchPlayers = async (search: string): Promise<Player[]> => {
  const res = await fetch(`/api/football?endpoint=players&search=${encodeURIComponent(search)}&season=2023&league=39`);
  if (!res.ok) throw new Error("Unable to search players");
  const data = await res.json();
  return (data.response ?? []).map(mapPlayer);
};

export const getPlayersByApproxPosition = async (position: string): Promise<Player[]> => {
  const seedSearch =
    position === "GK" ? "a" : position === "ST" ? "o" : position === "CB" ? "m" : position === "CM" ? "e" : "i";

  const res = await fetch(`/api/football?endpoint=players&search=${seedSearch}&season=2023&league=39&page=1`);
  if (!res.ok) throw new Error("Unable to load candidates");
  const data = await res.json();
  const players = (data.response ?? []).map(mapPlayer);

  return players.filter((player: Player) => {
    if (!player.position) return true;
    return player.position.toLowerCase().includes(position[0].toLowerCase());
  });
};
