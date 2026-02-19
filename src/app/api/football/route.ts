import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://v3.football.api-sports.io";
const ALLOWED_ENDPOINTS = new Set(["players", "players/topscorers"]);

type Endpoint = "players" | "players/topscorers";

const buildQuery = (searchParams: URLSearchParams) => {
  const query = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (["search", "league", "season", "team", "page", "id"].includes(key)) {
      query.set(key, value);
    }
  });
  return query.toString();
};

export async function GET(req: NextRequest) {
  const endpoint = req.nextUrl.searchParams.get("endpoint") as Endpoint | null;
  if (!endpoint || !ALLOWED_ENDPOINTS.has(endpoint)) {
    return NextResponse.json({ error: "Unsupported endpoint" }, { status: 400 });
  }

  const apiKey = process.env.APIFOOTBALL_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Server key missing" }, { status: 500 });
  }

  const query = buildQuery(req.nextUrl.searchParams);
  const url = `${BASE_URL}/${endpoint}${query ? `?${query}` : ""}`;

  try {
    const response = await fetch(url, {
      headers: {
        "x-apisports-key": apiKey,
      },
      next: { revalidate: 300 },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json({ error: "Proxy request failed" }, { status: 502 });
  }
}
