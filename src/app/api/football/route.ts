import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://v3.football.api-sports.io";
const ALLOWED_ENDPOINTS = {
  players: ["search", "league", "season", "team", "page", "id"],
  "players/topscorers": ["league", "season", "page"],
} as const;

type Endpoint = keyof typeof ALLOWED_ENDPOINTS;

const isEndpoint = (value: string): value is Endpoint => value in ALLOWED_ENDPOINTS;

const buildQuery = (endpoint: Endpoint, searchParams: URLSearchParams) => {
  const query = new URLSearchParams();
  const allowed = new Set(ALLOWED_ENDPOINTS[endpoint]);

  searchParams.forEach((value, key) => {
    if (allowed.has(key as never)) {
      query.set(key, value);
    }
  });

  return query.toString();
};

export async function GET(req: NextRequest) {
  const endpointValue = req.nextUrl.searchParams.get("endpoint");
  if (!endpointValue || !isEndpoint(endpointValue)) {
    return NextResponse.json({ error: "Unsupported endpoint" }, { status: 400 });
  }

  const apiKey = process.env.APIFOOTBALL_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Server key missing" }, { status: 500 });
  }

  const query = buildQuery(endpointValue, req.nextUrl.searchParams);
  const url = `${BASE_URL}/${endpointValue}${query ? `?${query}` : ""}`;

  try {
    const response = await fetch(url, {
      headers: { "x-apisports-key": apiKey },
      next: { revalidate: 300 },
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json({ error: "Proxy request failed" }, { status: 502 });
  }
}
