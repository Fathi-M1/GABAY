# GABAY

<p align="center">
  <img src="public/gabay%20png.png" alt="GABAY logo" width="160" />
</p>

<p align="center">
  <strong>Navigate the Pulse</strong><br />
  A Manila transit companion for LRT, MRT, and EDSA Bus commuters.
</p>

Top 3, FEU Tech Design Summit 2026.

GABAY is a front-end prototype of a phone-first app that helps a commuter see what is happening on nearby lines, ask for a faster way home, keep a simple Beep-style wallet in view, and look back at recent trips. The screens use sample data (Makati Central, illustrative train times, a demo rider named Juan Dela Cruz). There is no live transit API or real sign-in yet. The interface is the product for this submission.

## Features

- **Splash** (`/splash`) - Logo fill animation and a Get started button that opens the dashboard.
- **Sign in and sign up** (`/login`, `/signup`, `/forgot-password`) - Username, password, and recovery screens. These are visual only; they route into the app and do not talk to a backend.
- **Dashboard** (`/dashboard`) - Home grid with quick places, a small network map, a Beep balance card, Manila weather, and line status dots.
- **Nearby transit** (`/`) - LRT-1, LRT-2, MRT-3, and EDSA Bus cards with status, walk time, and a northbound/southbound switch, plus a "go fast" destination search.
- **Gabay.Ai** (`/ai-agent`) - A voice-style assistant screen with suggested prompts such as "Show me the fastest route home" and "Is the MRT-3 currently delayed?"
- **Map** (`/map`) - An SVG map of the NCR rail and bus lines.
- **Wallet** (`/wallet`) - A Beep card balance, recent transactions, and a GCash-style reload sheet.
- **Profile** (`/profile`) - Demo commuter profile, monthly travel summary, and a short commute history (for example LRT-1 Vito Cruz to Monumento).

The bottom bar on the main screens links Home (`/dashboard`), Gabay.Ai, and Profile.

## Tech stack

Taken from `package.json` in `gabay-hp`:

- Next.js 16.1.6 (App Router)
- React 19.2.3
- TypeScript
- Tailwind CSS 4
- lucide-react

## Setup

You need Node.js 18 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route is the nearby-transit list. The splash screen is at [http://localhost:3000/splash](http://localhost:3000/splash).

```bash
npm run build
npm start
```

No environment variables are required. There is no `.env` in this project. The existing `.gitignore` already ignores `node_modules`, `.next`, and `.env*` files. Do not commit `node_modules` or `.next`.

## Project structure

```
app/
  page.tsx                 Nearby transit list
  layout.tsx               Root layout
  globals.css
  splash/page.tsx
  login/page.tsx
  signup/page.tsx
  forgot-password/page.tsx
  dashboard/page.tsx       Home grid
  ai-agent/page.tsx        Gabay.Ai
  profile/page.tsx
  map/page.tsx             Empty in this folder; implementation lives in gabay-ios
  wallet/page.tsx          Empty in this folder; implementation lives in gabay-ios
  components/bottomnav.tsx
public/
  gabay png.png
  gabay circle png.png
  gabay pngwhite.png
```

## Team

Built for the FEU Tech Design Summit 2026.

<!-- Add everyone who should be credited, and remove this comment.
- Name, role
- Name, role
-->

## License

Not specified yet. Add a license if you want others to reuse this work.
