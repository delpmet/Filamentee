<p align="center">
  <img src="docs/logo.png" alt="Filamentee" width="96" height="96">
</p>

<h1 align="center">Filamentee</h1>

<p align="center"><strong>The right settings for the spool in your hand.</strong><br>Bambu Studio filament profiles for the Bambu Lab A1, checked against real data.</p>

<p align="center">
  <a href="https://delpmet.github.io/filamentee/"><img alt="Open the app" src="https://img.shields.io/badge/open%20the%20app-5B3FD9?style=for-the-badge&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://github.com/delpmet/filamentee/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/delpmet/filamentee/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1B1530"></a>
  <img alt="No build step" src="https://img.shields.io/badge/build%20step-none-1B1530">
  <img alt="Runs in the browser" src="https://img.shields.io/badge/runs-100%25%20in%20browser-1B1530">
</p>

Filamentee gives you print settings for a spool and a Bambu Studio profile you can import in one step. Pick a brand, material and color. It shows the settings for the Bambu Lab A1 with a 0.4 mm nozzle, plus a short note on known quirks, and downloads a profile named `brand_material_color.json`.

![Filamentee on desktop, light theme](docs/screenshot.png)

<p align="center"><img src="docs/screenshot-mobile.png" alt="Filamentee on a phone" width="300"></p>

## Why

Bambu Studio ships with presets for Bambu's own filament. Third-party spools need settings you have to find and type in yourself. Filamentee starts from a database of published values and shows where each number came from, so you can tell a checked value from a guess.

## What it does

- **Brand, material and color lookup**: the 10 most popular brands sit at the top of the list.
- **Source badges on every setting**: **Verified**, **Verified range**, **AI estimate** or **Not recorded**.
- **Estimates only fill gaps**: AI estimates appear only where the database has no value, and each one is labeled.
- **Quirk notes**: short, AI-written notes on common problems with a brand and material.
- **Bambu Studio export**: a user preset JSON that imports in one step.
- **Light and dark themes**, with a layout that works on phones.

## How it's built

```
index.html               the whole app: markup, styles and script
docs/                    logo and screenshots
tests/app.test.js        checks the page structure and inline scripts
.github/workflows/ci.yml runs the tests on every push and pull request
THIRD-PARTY-NOTICES.md   data sources and trademark notes
```

- **One file, no build step.** Markup, styles and script live in `index.html`. Open it from disk or host it anywhere static.
- **Database-first.** Settings come only from the snapshot of the Open Filament Database. The AI writes quirk notes and labeled gap estimates, and never replaces a database value.
- **Works offline.** The data snapshot is embedded, so the page doesn't need a server.
- **Snapshot date in the footer.** Shows how fresh the data is.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Tests (Node 18+):

```bash
npm test
```

## Deploy

GitHub Pages serves the root of `main`. Any static host works the same way: upload the folder.

## Data and credits

Filament data comes from the [Open Filament Database](https://openfilamentdatabase.org), a community project under the MIT license. The snapshot date is in the page footer.

## Limits

- Settings are a starting point. Print a small test before a long job.
- Estimates are not verified. Check the label on each value.
- Profile export targets the Bambu Lab A1 with a 0.4 mm nozzle.

## License

MIT; see [LICENSE](LICENSE). Third-party data and notices are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
