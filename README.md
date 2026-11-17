# XI War

A football lineup game built with Next.js. Pick a formation, build your starting XI from real Premier League players, then go head to head against the CPU or a friend to see whose XI scores higher.

## Features

**Lineup Builder** (`/builder`)
- Formations: 4-3-3, 4-4-2 and 3-5-2
- Click a slot, search for a player, then assign, swap or remove them
- Lineups are saved in the browser with localStorage

**Playing XI War** (`/war`)
- Both sides pick a player for each position, from 4 candidates per slot
- Two modes: User vs CPU, or Hotseat (two players on one screen)
- Transparent scoring: each player's base rating plus a team chemistry bonus

## How scoring works

- **Base score:** the player's match rating from API-Football. If a player has no rating, a stable fallback score is generated from their ID, so results stay consistent.
- **Chemistry:** +2 for each pair of teammates from the same club and +1 for each pair from the same country, capped at +10 per team.
- The bonus is shared across the players who earned it, and the full breakdown is shown after every match.

The scoring logic lives in `src/lib/scoring.ts` and has unit tests in `src/lib/scoring.test.ts`.

## API and security

- Player data comes from [API-Football](https://www.api-football.com/) through a server-side proxy route (`/api/football`), so the API key never reaches the browser.
- The proxy only forwards whitelisted endpoints and query parameters.
- Responses are cached for 5 minutes to stay within the API's rate limits.

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, ESLint, Node's built-in test runner

## Run it locally

```bash
npm install
cp .env.example .env.local    # then add your APIFOOTBALL_KEY
npm run dev
```

Checks:

```bash
npm run test
npm run lint
npm run build
```

## Credits

Player data and images are provided by API-FOOTBALL (API-SPORTS). This is a fan project and is not affiliated with the Premier League or any club.
