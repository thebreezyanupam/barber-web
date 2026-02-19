# XI War (MVP)

XI War is a production-ready MVP built with **Next.js 14 App Router + TypeScript + Tailwind + ESLint**.

## Features

- **Lineup Builder** (`/builder`)
  - Formation picker (`4-3-3`, `4-4-2`, `3-5-2`)
  - Click slot → search player → assign/remove/replace
  - Saved lineups in localStorage
- **Playing XI War** (`/war`)
  - 1v1 selection flow by position with 4 candidates per slot
  - Modes: User vs CPU and Hotseat User vs User
  - Transparent scoring: base ratings + chemistry
- **About** (`/about`) with credits/disclaimer

## API & Security

- Uses API-Football (API-SPORTS) through a server-side proxy route at `/api/football`.
- API key is read from `APIFOOTBALL_KEY` in `.env.local`.
- Proxy only allows whitelisted endpoints.
- Player photos are rendered directly from provider URLs (not rehosted).

## Setup

1. Install deps
   ```bash
   npm install
   ```
2. Create env file:
   ```bash
   cp .env.example .env.local
   ```
3. Add your API key to `.env.local`:
   ```bash
   APIFOOTBALL_KEY=your_key_here
   ```
4. Run app:
   ```bash
   npm run dev
   ```

## Quality checks

```bash
npm run test
npm run lint
npm run build
```

## Data/Image credits

Player data and images are provided by **API-FOOTBALL (API-SPORTS)**.
