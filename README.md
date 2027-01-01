# ha-condensation-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-condensation-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-condensation-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-condensation-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-condensation-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-condensation-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-condensation-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-condensation-card)](https://github.com/juju35/ha-condensation-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-condensation-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/images/icon.svg" alt="Condensation Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-condensation-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Rank rooms by surface temperature margin above the dew point with an illustrated Lovelace card for Home Assistant. Compare measured glass temperatures with glazing estimates when no probe is available. Review 24-hour humidity exposure and outdoor drying conditions.

Start with room temperature, relative humidity and an outdoor thermometer. Add a glass temperature probe to replace the estimate, or configure several rooms to see which window needs attention first.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-condensation-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Condensation](#condensation) | `custom:condensation-card` | Rank rooms by surface temperature margin above the dew point. |

| Condensation Card | Condensation Card (dark) |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card.png" alt="Condensation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card-dark.png" alt="Condensation, dark" width="400"> |

## Features

- **Illustrated 90 px header** with droplets that become more visible as the surface approaches the dew point.
- **Room ranking** by condensation risk, prolonged humidity and temperature margin.
- **Surface temperature** from a contact probe or an estimate based on single, double or triple glazing.
- **24-hour exposure** showing both time above the humidity threshold and the hours actually observed.
- **Ventilation guidance** comparing indoor and outdoor dew points when both outdoor readings are present.
- **Visual editor**, YAML configuration, light and dark themes, narrow layouts and [22 languages](#translations).

## Supported integrations

| Integration | What the cards use |
|---|---|
| [Sensor](https://www.home-assistant.io/integrations/sensor/) | Read room humidity, indoor and outdoor temperatures, an optional glass probe and outdoor humidity. |
| [History](https://www.home-assistant.io/integrations/history/) | Retrieve humidity samples for all rooms in one request. |
| [Recorder](https://www.home-assistant.io/integrations/recorder/) | Retain the humidity history needed by the exposure bars. |

## Prerequisites

Home Assistant 2024.8 or later. Indoor temperature and relative humidity plus a surface or outdoor temperature reading.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-condensation-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-condensation-card` — Type: **Dashboard**
3. Open **Condensation Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers `/local/community/ha-condensation-card/condensation-card.js` for you.

### Manual

1. Download `condensation-card.js` and the `condensation-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-condensation-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/condensation-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Use the visual editor for the main settings or paste a YAML example into the dashboard code editor. Replace the example entity IDs with your own.

```yaml
# Minimal
type: custom:condensation-card
temperature: sensor.bedroom_temperature
humidity: sensor.bedroom_humidity
outside: sensor.garden_temperature
```

```yaml
# Full example — Multiple rooms
type: custom:condensation-card
outside: sensor.garden_temperature
outside_humidity: sensor.garden_humidity
humid_limit: 70
humid_hours: 6
rooms:
  - name: Bedroom
    temperature: sensor.bedroom_temperature
    humidity: sensor.bedroom_humidity
    glazing: double
  - name: Kitchen
    temperature: sensor.kitchen_temperature
    humidity: sensor.kitchen_humidity
    surface: sensor.kitchen_window
```

### Condensation

| Option | Default | Description |
|---|---|---|
| `title` | Localized card name | Optional heading |
| `rooms` | — | List of rooms with individual overrides |
| `name` | — | Label for a list entry |
| `temperature` | — | Indoor temperature sensor (°C or °F) |
| `humidity` | — | Indoor humidity sensor (%) |
| `outside` | — | Outdoor temperature sensor |
| `outside_humidity` | — | Outdoor humidity sensor (%) |
| `surface` | — | Measured surface temperature sensor |
| `glazing` | — | Approximate single, double or triple glazing |
| `factor` | 0.7 | Thermal surface factor |
| `humid_limit` | 70 | Relative humidity threshold (%) |
| `humid_hours` | 6 | Cumulative exposure alert (hours) |
| `language` | Auto | Override the Home Assistant language. See [Translations](#translations). |
| `animations` | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |

## Screenshots

### Animations

| State | Light | Dark |
|---|---|---|
| High condensation risk — droplets sliding down with streaks, thickening fog, rising vapour, swaying plant and pulsing mould spots | <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/condensation.gif" alt="Condensation animated" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/condensation-dark.gif" alt="Condensation animated, dark" width="400"> |

### Condensation

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card.png" alt="Condensation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card-dark.png" alt="Condensation, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card-narrow.png" alt="Condensation narrow" width="280"> | <img src="https://raw.githubusercontent.com/juju35/ha-condensation-card/main/screenshots/card-narrow-dark.png" alt="Condensation narrow, dark" width="280"> |

## How it works

Set `surface` to a glass temperature sensor for better accuracy. Otherwise the estimate is outdoor temperature plus `factor` times the indoor–outdoor difference. Calibrate this approximate factor (0–1) against a measured surface. Inputs in °F are converted to °C. Humidity must be in percent.

The Magnus approximation gives the dew point. At or below it, condensation is possible. A margin below 3 °C is a warning. This estimate cannot diagnose mould.

Rooms inherit top-level settings. Measured glass temperature wins, then optional approximate glazing presets (single 0.35, double 0.7, triple 0.85), then factor. The header follows the highest risk, breaking ties by sustained humidity and smallest margin. Each room shows its margin and humidity. Outdoor dew point at least 1 °C lower favours ventilation when needed.

Recorder history is requested in one batch every five minutes. The bar shows hours above the threshold over the last 24 h. Missing readings reduce coverage. Six cumulative hours by default trigger a dampness indicator. These adjustable thresholds describe recent observations.

The 24-hour warning describes past exposure. The current surface margin and current humidity determine the advice. A room that has dried out can retain the historical warning without a recommendation to dehumidify.

## Development

```bash
npm install
npm run build        # bundles src/ into dist/condensation-card.js (+ one translation file per language)
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests (node --test)
npm run screenshots  # renders the cards (and GIF animations, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves, and `scripts/i18n-split.mjs` extracts the 21 non-English translation tables.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs it from. The screenshots are rendered by the **Screenshots** workflow on pull requests and committed to the pull request's branch as `juju35-screenshots[bot]`: do not edit or commit them by hand.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`, with `npm install`)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-condensation-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `condensation-card.js` and its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings. They use the full locale when translated (`sr-Latn`), otherwise its base language (`fr-FR` → `fr`, `pt-BR` → `pt`, European Portuguese), otherwise English. The following languages are supported.

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European, including `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Set `language` in YAML or the visual editor to override the dashboard language.

```yaml
type: custom:condensation-card
temperature: sensor.bedroom_temperature
humidity: sensor.bedroom_humidity
outside: sensor.garden_temperature
language: fr
```

Contributions for additional languages are welcome!

## Credits

Icons from [Material Design Icons](https://pictogrammers.com/library/mdi/).

## License

[MIT](https://github.com/juju35/ha-condensation-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
