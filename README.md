# Filamentee

Filamentee gives you print settings for a filament spool and a Bambu Studio profile you can import in one step.

Pick a brand, material and color. Filamentee looks up the spool in the Open Filament Database, shows the settings for the Bambu Lab A1 (0.4 mm nozzle), and lets you download a profile named `brand_material_color.json`.

## Features

- Brand, material and color lookup, with the 10 most popular brands listed first
- Each setting is labeled as **Verified**, **Verified range**, **AI estimate** or **Not recorded**
- AI estimates fill only the gaps the database doesn't cover, and each one is labeled
- Short AI-written notes on common quirks for the brand and material
- Bambu Studio user preset export, ready to import
- Light and dark themes, works on phones

## Use it

Open the live page: https://delpmet.github.io/filamentee/

Or open `index.html` in any modern browser. There is no build step and no account.

## How it works

- `index.html` is the whole app: markup, styles and script in one file.
- Filament data comes from a snapshot of the [Open Filament Database](https://openfilamentdatabase.org). The snapshot date appears in the page footer.
- Settings come only from the database. The AI writes quirk notes and labeled estimates for gaps and never replaces database values.

## Data and credits

Filament data is from the [Open Filament Database](https://openfilamentdatabase.org), a community project released under the MIT license.

Bambu Studio profile fields follow Bambu Lab's public preset format. This project is not affiliated with Bambu Lab.

## Limits

- Settings are a starting point. Print a small test before a long job.
- Estimates are not verified. Check the label on each value.
- Profile export is built for the Bambu Lab A1 with a 0.4 mm nozzle.

## License

MIT. See [LICENSE](LICENSE).
