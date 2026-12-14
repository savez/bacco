# Bacco

<p align="center">
  <img src="docs/banner.png" alt="Bacco — your offline, private wine and beer journal" width="100%" />
</p>

[Italiano](README.md) · **English**

[![CI](https://github.com/savez/bacco/actions/workflows/ci.yml/badge.svg)](https://github.com/savez/bacco/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/savez/bacco?label=release)](https://github.com/savez/bacco/releases)
[![App](https://img.shields.io/website?url=https%3A%2F%2Fbacco-8in8.onrender.com&label=app&up_message=online&down_message=offline)](https://bacco-8in8.onrender.com)
[![Website](https://img.shields.io/badge/website-bacco.smzstudio.it-C9607F)](https://bacco.smzstudio.it/en/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3-42b883)](https://vuejs.org/)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8)](https://web.dev/progressive-web-apps/)

**Bacco** is a PWA for keeping a personal journal of the wines and beers you drink:
photo, rating, tasting notes, food pairing, place and memories. It works offline and
**your data stays on your phone**: no account, no server, no tracking.

🌐 **Project website**: <https://bacco.smzstudio.it/en/>

🍷 **App**: <https://bacco-8in8.onrender.com>

> The app interface is in Italian.

<p align="center">
  <img src="docs/screenshots/registro-dark.png" alt="Bottle journal, dark theme" width="24%" />
  <img src="docs/screenshots/dettaglio-dark.png" alt="Bottle detail" width="24%" />
  <img src="docs/screenshots/condividi-dark.png" alt="Shareable card" width="24%" />
  <img src="docs/screenshots/registro-light.png" alt="Bottle journal, light theme" width="24%" />
</p>

## Features

- 🍾 **Log a bottle in two steps**: *What is it* (photo, type, name…) and then *Cellar or
  tasting*, with a counter for the bottles you put in the cellar.
- 📷 **Photos** taken in the app or picked from the gallery.
- 🍇 **Full record**: subcategory (Red, White, IPA, Stout…), appellation
  (DOCG, DOC, IGT, IGP), vintage, ABV, tasting analysis, food pairing, notes.
- 🍷 **Grape variety**: pick from a list of common varieties (red and white) or, with
  *Other…*, type your own; it shows in the list and is searchable.
- ✏️ **Customizable lists**: whatever you type with *Other…* (grape, type, appellation,
  aromas, pairings) stays in the menu for future bottles. In **Settings → Lists** you
  add, rename and delete your own entries; the built-in ones are fixed.
- 🏷️ **State seal**: the code on the strip of DOC and DOCG wines
  (e.g. ADK007842971), to be checked with the official *Trust your wine* app from the Poligrafico.
- ⭐ **1 to 5 rating** with bottles instead of stars and a description for each level.
- 🗂️ **Journal** with search and filters by type, year and month.
- 🍷 **Personal cellar**: Diary, Cellar and Wishlist are three tabs on the Home screen, each
  with its own count; in the Cellar every bottle has its own **Uncork** button, and on the
  first uncork Bacco asks how it was. Movement log (in, out, adjustments) and "Correct quantity".
- 📝 **Wishlist** of wines and beers to try: name, producer, vintage, who recommended it and
  a link to the data sheet. When you taste it, **I tried it** opens the entry form already
  filled in and removes it from the list.
- 🏷️ **Tasting notes**: different aromas for wine and beer, plus pairings, chosen from a menu
  that adds one entry at a time (with *Other…* for new ones), plus free text; search also
  finds "tannic" or "pizza".
- 🗺️ **Map** of the places where you drank (only if you allow location access).
- 📤 **Shareable card** for social media, "I drank this" style.
- 💾 **Backup** in JSON (with photos) and CSV export for spreadsheets, with a reminder every 30 days.
- 📱 **Installable** on the Home screen and usable offline.
- 🌗 **Light and dark theme**, accessible (WCAG AA), designed mobile-first.

<p align="center">
  <img src="docs/screenshots/cantina-dark.png" alt="In cellar filter with bottles to taste" width="32%" />
  <img src="docs/screenshots/assaggio-dark.png" alt="Tasting with rating and aroma chips" width="32%" />
  <img src="docs/screenshots/movimenti-dark.png" alt="Bottle record with cellar and movement log" width="32%" />
</p>

## Privacy

- No login and no server: everything lives in the browser's IndexedDB.
- No journal data leaves the device, except through a backup or a share you make yourself.
- The only network requests are read-only calls to public services:
  OpenStreetMap tiles for the map
  (which only receives the tile coordinates).
- Camera and location are requested only when you use them, never at startup.

Details in [SECURITY.md](SECURITY.md).

## Install as an app

- **Android / Chrome**: menu ⋮ → *Install app*
- **iPhone / Safari**: Share → *Add to Home Screen*
- **Desktop**: install icon in the address bar

The app checks for a new version on its own; in **Settings → Version** you can look for
one and install it right away with *Check for updates*.

## Development

You only need **Docker** (with `docker compose`): Node 24 runs in the containers.

```bash
git clone https://github.com/savez/bacco.git
cd bacco
docker compose up dev            # http://localhost:5173
```

| Command                                   | What it does                                           |
| ----------------------------------------- | ------------------------------------------------------ |
| `docker compose up dev`                   | Dev server with hot reload                             |
| `docker compose exec dev npm run lint`    | ESLint                                                 |
| `docker compose exec dev npm test`        | Vitest tests                                           |
| `docker compose exec dev npm run build`   | Production build in `dist/`                            |
| `docker compose up --build web`           | Production PWA with nginx on :8080 (HTTP) and :8443 (HTTPS) |

To try it from your phone on the local network (HTTPS with an `mkcert` certificate) see
[CONTRIBUTING.md](CONTRIBUTING.md#provare-dal-telefono).

**Stack**: Vue 3, Vue Router, Tailwind CSS 4, Dexie (IndexedDB), vite-plugin-pwa (Workbox),
Leaflet, Vitest.

## Deploy

The PWA is a static site published on [Render](https://render.com) from the
[blueprint](render.yaml): every push to `main` updates it. Releases are generated by
[release-please](https://github.com/googleapis/release-please) from
[Conventional Commits](https://www.conventionalcommits.org/).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) (in Italian). Bugs and ideas →
[issues](https://github.com/savez/bacco/issues/new/choose); vulnerabilities →
[private report](https://github.com/savez/bacco/security/advisories/new).

## Support the project

If you like Bacco, [buy me a beer or a wine](https://buymeacoffee.com/goeokwihgz) 🍺🍷

## License

[MIT](LICENSE) © Saverio Menin.
Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
