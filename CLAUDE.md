# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

"How Many More?": a satirical clicker about Gaza genocide classification. The player, cast as a "compliance officer", clicks a denial button 20 times (5% per click) to "re-classify mass killing as acceptable losses". Each click shows one satirical line, the page darkens by stage, a "Reality Feed" shows live casualty data, and at 100% the button shatters and a reveal shows UN Genocide Convention Article II plus sourced conclusions that it is genocide.

**Status (Dec 2026): being migrated off Replit to a fully static site.** It was built and hosted entirely on Replit (Express + Neon Postgres + Gemini) at `howmanymore.xyz`. The Replit deployment is down and that domain has lapsed (now parked for resale), so don't reference it. The client no longer calls any server. Target host is Cloudflare (static assets, free `workers.dev` address first, domain to be chosen). Not yet deployed: the owner wants it kept local for now.

The subject is grave and the piece will face hostile scrutiny:
- Never hardcode casualty figures. All numbers come from live Tech For Palestine data at runtime.
- Satire must target deniers, bureaucrats and euphemism, never the victims.
- Factual claims in the reveal (Article II text, the Amnesty / IAGS / UN Commission of Inquiry attributions) were verified against primary sources; re-verify before changing their wording.
- English only for now. The other five translations (ar, he, es, fr, de) were removed on purpose (meaning had drifted); they are in git history if needed.

## Commands

```bash
npx vite            # dev server for the static client (root is client/, per vite.config.ts)
npx vite build      # build to dist/public
npx vite preview    # serve the built dist/public (default port 4173)
npx tsc --noEmit    # typecheck: expect exactly 7 errors, all pre-existing (see "Dead code")
```

No test suite, no linter. Verify UI changes by building, previewing, and playing a full 20-click run in a browser.

Do **not** use `npm run dev` / `npm run build` / `npm start`: they still run the old Express server, which throws at startup without `DATABASE_URL`, and they use inline `NODE_ENV=...` that fails in PowerShell.

Env: `VITE_GA_MEASUREMENT_ID` (GA4, optional; a console warning without it). No other env vars are needed.

## Architecture

The entire live app is `client/src/App.tsx`, rendered by `client/src/main.tsx`. It contains its own React Query client and inline components: `ContentWarningModal`, `GenocideReveal`, and `GenocideGauge` (the game). No router.

- **Data:** fetched in the browser from `https://data.techforpalestine.org/api/v3/summary.min.json` (CORS allows `*`) and mapped to the app's shape (`west_bank` becomes `westBank`, `gaza.last_update` becomes `lastDailyUpdate`). Refetches every 10 minutes. If no data has loaded, a full "Data Unavailable" screen shows; if a later refetch fails, the game keeps the last data and shows a small note.
- **Game logic:** each click computes the new count, gets that count's message, and shows it in the snackbar. Stage effects come from `getStageEffects()` in `lib/enhanced-satirical-messages.ts`, applied in the click handler as `darkening-N` classes on `<body>` (the single source of truth). CSS variables under `body.darkening-N` in `index.css` re-tint panels, borders, muted text and reds.
- **Messages and labels:** `lib/enhanced-satirical-messages.ts` holds the 20 static satirical lines (index ranges map to stages; the last two are reserved for the collapse) and the stage button labels; English label strings live in `lib/i18n.ts`. The current lines are drafts the owner is still editing.
- **Analytics:** `lib/analytics.ts` injects gtag and has event helpers. Completions fire `trackRevelation('view')`.
- **Styling:** `client/src/index.css` plus heavy inline styles in `App.tsx`. Use `--blood-red-text` (#EF4444) for red text, since `--blood-red` (#B00020) fails contrast as text and is for fills and borders only. Fonts: Inter (UI) and Source Serif 4 (reveal, Article II, key figures), loaded once in `client/index.html`.

### Leftovers from the Replit version

- `server/`, `shared/`, `drizzle.config.ts`, and the Express, Drizzle, Neon, Gemini and passport packages in `package.json` are no longer used at runtime. The owner has not yet decided whether to delete them: ask before removing.
- **Dead client code (why tsc fails):** `pages/*`, `components/MainInterface.tsx`, `components/ContentWarningModal.tsx`, `components/GenocideReveal.tsx`, `components/FactPanel.tsx`, `components/ToastNotification.tsx`, `components/LanguageSelector.tsx`, `hooks/use-game-state.ts`, `hooks/use-casualty-data.ts`, `lib/queryClient.ts`, `lib/satirical-messages.ts` are from an earlier version and not reachable from `App.tsx`. Edit `App.tsx`, not these. Ask before deleting them.
- `client/index.html` links `/manifest.webmanifest` and registers `/sw.js`, but neither exists, so the console shows errors for both. These are pre-existing.
- `README.md`, `replit.md` and the `*_AUDIT_REPORT.md` / `*_GUIDE.md` / `DEPLOYMENT_READINESS_CHECKLIST.md` files describe the old Replit setup and overstate some features (PWA, rate limiting). `attached_assets/` holds the original Replit build prompts and screenshots.
