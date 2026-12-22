# Plan: Lista przyjemności PWA

A simple, phone-first PWA that holds a list of enjoyable things to do, lets you tick them off through the day, proposes one every 4 hours via notification, and resets every 24 hours. Vite + Vue 3 + TypeScript, with `vite-plugin-pwa` already set up in the template. Persistence is `localStorage` only — no database.

## 1. Data & state (localStorage)

- [x] Item list lives in the repo as a static JSON file (`src/data/items.json`), imported directly at build time so it's bundled, offline-ready, and type-checked in TS. Each item has a stable, permanent ID (slug or UUID — never an array index) and a `title`. No add/edit/delete UI; the list is finite and edited in git.
- [x] No Pinia yet — add the `pinia` dependency. Store shape: read-only item list from the JSON import, daily tick state, getters for progress / unticked items, actions for `toggle(id)` and reset.
- [ ] Persist only the daily tick state to one versioned localStorage key via a manual `store.$subscribe(...)` (no persistence plugin):
  ```json
  { "v": 1, "day": "2026-12-22", "selected": ["read-book", "short-walk"] }
  ```
  `selected` holds only ticked item IDs (absence = not done); `day` is the **local calendar date** (YYYY-MM-DD) the ticks belong to.
- [ ] Daily reset: "one day" means local calendar time, so ticks reset at local midnight. On load and on `visibilitychange`/`focus`, if the stored `day` differs from today's local date, clear `selected` and update `day`. Don't rely on a `setInterval` alone — mobile browsers throttle/suspend background timers.
- [ ] Ignore and prune IDs in `selected` that no longer exist in `items.json` (protects against removed/renamed items).
- [ ] Seed the list in `items.json` with a few example items so it never feels empty on first run.
- [ ] Handle localStorage failures gracefully (private mode / quota): fall back to in-memory state.

## 2. Core UI (mobile-first)

- [ ] Main screen: list of items with big tappable check rows, ticked items visually dimmed/celebrated, progress counter ("3 of 8 enjoyed today").
- [ ] Add / edit / delete items (simple modal or inline sheet, big touch targets).
- [ ] Proposal card: shows the currently suggested item and lets you tick it or shuffle to another.
- [ ] Empty and "all done" states that feel rewarding.

## 3. Look & feel

- [ ] Pick a vibrant, non-corporate palette and a friendly rounded typeface; apply via CSS custom properties.
- [ ] Playful details: bouncy tick animation, confetti/sparkle on completion, soft gradients, card-based layout.
- [ ] Phone ergonomics: safe-area insets, bottom-anchored add button, `theme-color` matching the design, standalone display mode.

## 4. PWA shell

- [ ] Complete the manifest: real app icons (192/512, maskable), `display: standalone`, orientation, `background_color`, `theme_color`.
- [ ] Verify the service worker precaches the app and works offline; add an install prompt/instructions for iOS/Android.
- [ ] Update `index.html` (title, lang, apple-touch-icon, viewport-fit=cover).

## 5. Notifications (the tricky part)

- [ ] Request permission at a sensible moment (not on first load) via the service worker.
- [ ] "Propose an item every 4 hours": schedule locally (timer + persisted `lastNotifiedAt`) so missed proposals catch up on next open.
- [ ] Show the notification through the service worker; tapping it focuses the app and surfaces that proposal.
- [ ] ⚠️ Platform caveat: browsers can't reliably fire local notifications while a closed PWA isn't running (especially iOS). Without a backend, the realistic experience is "notify while open/backgrounded + propose on next open". Decide whether that's acceptable or whether a tiny push service is worth it later.

## 6. Polish & shipping

- [ ] Empty/error handling for localStorage (private mode, quota).
- [ ] QA on a real phone over HTTPS (tunnel or deployed preview), test install + offline + notification flow.
- [ ] Run Lighthouse PWA check, then deploy as a static site (Netlify/Vercel/GitHub Pages).

## Open questions before building

1. ~~Reset: at local midnight, or exactly 24h after the first open?~~ → Local calendar day; resets at local midnight.
2. Should proposals prefer unticked items, and exclude ones already ticked today?
3. Language: Polish, English, or both?
4. Is the "notify only while the PWA is open/backgrounded" limitation acceptable for v1?
