# BePrepared

An offline, installable web app (PWA) for household preparedness for crises and emergencies in Europe, in **English and Greek**.

Content is adapted from *Preparing for Crises and Emergencies* (Finnish Ministry of the Interior, Helsinki 2026, ISBN 978-952-324-809-0 (PDF), CC BY-SA 4.0): <https://suomi.fi/preparedness>

## What's in it (v2: mobile app)

- **Home**: a large amber "What to do now" button, your supplies progress ring, the household water and food calculator, tiles for each emergency topic, a 112 call button, your country, and the guide to preparing.
- **Act now**: three steps to follow when a warning arrives, a 112 call button, and quick links.
- **Checklist**: the 14 supplies from the guide, with a progress ring. Ticks are saved on the device, and the list can be printed.
- **Countries**: search, plus official national advice for the EU and 15 countries. You can pin your own country.
- **Settings**: language, text size (three steps), appearance (follow the device, light or dark), your country, offline status, install, share, and About.
- **App behaviour**:
  - A top app bar with a Back button; the screen title appears in the bar as you scroll.
  - A bottom tab bar and animated screen transitions (off when reduced motion is on).
  - A welcome screen on first launch that asks for language and country.
  - Home-screen shortcuts (Act now, Checklist), install screenshots, and an in-app install prompt on Android and desktop Chrome (instructions on iOS).

## Files

```
index.html              app shell (app bar, screen, tab bar, welcome dialog)
css/app.css             styles (light/dark, print)
js/content.js           ALL text (en + el) and the country list  ← edit content here
js/app.js               rendering, router, checklist, offline status, install
sw.js                   service worker (precache + cache-first)
manifest.webmanifest    PWA manifest
icons/                  app icons (svg, 192, 512, maskable, apple-touch) + shortcut icons
screenshots/            install-sheet screenshots (not cached offline)
fonts/                  Fira Sans + Fira Sans Condensed (Latin + Greek subsets, OFL)
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000  (service workers need localhost or HTTPS)
```

## Deploy (e.g. GitHub Pages)

Push the folder to a repository and enable Pages. All paths are relative, so it also works from a sub-path such as `https://<user>.github.io/beprepared/`.

## Updating content

1. Edit `js/content.js`. Keep the `en` and `el` structures in step with each other.
2. Change the `CACHE` name in `sw.js` (for example `beprepared-v2.0.1`) and `VERSION` in `js/app.js`.
   Installed copies pick up the update on their next online visit and show a "Reload" prompt.

## Licence

- Content: **CC BY-SA 4.0**. This is an adaptation of the Finnish Ministry of the Interior guide, and the changes are listed on the About screen. The adaptation is not endorsed by the Ministry.
- Code: MIT.
- Fonts: SIL Open Font License 1.1 (`fonts/OFL.txt`).

See `LICENSE.md`.
