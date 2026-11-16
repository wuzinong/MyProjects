# 历史经纬 · History Atlas

A bilingual React + Three.js historical atlas: 24 curated time slices, 120 unique events, and clickable schematic areas for 56 civilizations, states, and polities.

## Run locally

Requires Node.js 22.12+ or 24 and npm.

```powershell
npm ci
npm run dev
```

Open `http://127.0.0.1:4173`. The development server only binds to the local machine.

```powershell
npm run build
npm run preview
```

Publish the generated `dist` directory to a static host. No backend, account, runtime map service, or secret is required. For a subdirectory deployment, supply Vite's `--base` option or configure `base` in `vite.config.ts` before building. Hash-based share links do not require server route rewrites.

## Content and geography

- `scripts\catalog.ts`, `scripts\civilizations.ts`, and the three `*-chapters.ts` files are the editable source of the historical collection.
- `npm run prepare:data` validates and regenerates the lightweight TypeScript index and the per-node JSON/GeoJSON in `public\data`.
- Years are negative for BCE and positive for CE; there is no year zero. A node displays a stated historical period, not only events in its anchor year.
- Areas are original, deliberately simplified envelopes around documented core regions. They are **not exact borders, complete spheres of influence, sovereignty claims, or reconstructions of ancient coastlines**.
- Event summaries are original bilingual educational descriptions with references. Approximate and conventional dates are marked; historical interpretation and chronology can remain disputed. References include institutional sources and encyclopedia articles, not a claim of academic peer review.
- The base map is generated from **Natural Earth public-domain land data**, distributed by `world-atlas`. `npm run prepare:earth` regenerates the local texture; attribution and licensing metadata are in `public\assets\earth\license.json`.

## Behavior

Choose a node, then select an area or a civilization in the accessible text list. Search works in both languages. Share links retain node, civilization, optional event, and language.

Playback advances every five seconds, stops at the last node, and pauses for manual navigation or details. Hidden tabs pause playback. WebGL, texture, geometry, and content failures have explicit fallback or retry paths; text exploration does not depend on 3D support.

## Checks

```powershell
npm run lint
npm run typecheck
npm run format:check
npm run validate:data
npm run test -- --run
npm run test:e2e
```

Install a missing browser with `npx playwright install chromium`. E2E tests own and stop their local server; port 4173 must be free. Unit tests cover data, dates, state, loading, and geometry; browser tests exercise actual WebGL picking and UI recovery paths.

`scripts\audit-sources.ts` is an optional, TLS-verifying citation checker using `curl`. It writes an editorial review report to a supplied path, respects rate limiting, and supports `--resume`. HTTP availability or a matching year alone is **not** proof of a historical claim; review the linked source in context.
