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

<p align="center"><img src="images/icon.svg" alt="Condensation Card" width="120"></p>

Rank rooms by surface temperature margin above the dew point with an illustrated Lovelace card for Home Assistant. Compare measured glass temperatures with glazing estimates when no probe is available. Review 24-hour humidity exposure and outdoor drying conditions.

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-condensation-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Condensation](#condensation) | `custom:condensation-card` | Rank rooms by surface temperature margin above the dew point. |

| Light | Dark |
|---|---|
| <img src="screenshots/card.png" alt="card light" width="400"> | <img src="screenshots/card-dark.png" alt="card dark" width="400"> |

## Features

- Rank rooms by surface temperature margin above the dew point.
- Compare measured glass temperatures with glazing estimates when no probe is available.
- Review 24-hour humidity exposure and outdoor drying conditions.
- Illustrated header, status pill, responsive tiles, light and dark themes.
- Visual editor and YAML configuration. English and French are bundled.

## Supported integrations

- Temperature and humidity sensors
- Recorder history
- Outdoor weather sensors

## Prerequisites

Home Assistant 2024.8 or later. Indoor temperature and relative humidity plus a surface or outdoor temperature reading.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

After the first release, add [juju35/ha-condensation-card](https://github.com/juju35/ha-condensation-card) as a custom **Dashboard** repository in the Marketplace or HACS. Install **Condensation Card** and reload your browser.

### Manual

1. Download `condensation-card.js` from the [latest release](https://github.com/juju35/ha-condensation-card/releases/latest) or build it locally following [Development](#development).
2. Copy the file to `/config/www/`.
3. Add `/local/condensation-card.js` as a JavaScript module under **Settings → Dashboards → Resources**.
4. Reload the browser and open the dashboard card picker.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Condensation

```yaml
type: custom:condensation-card
temperature: sensor.living_temperature
humidity: sensor.living_humidity
outside: sensor.outdoor_temperature
factor: 0.7
```

| Option | Meaning and default |
|---|---|
| `title` | Optional heading |
| `rooms` | List of rooms with individual overrides |
| `name` | Label for a list entry |
| `temperature` | Indoor temperature sensor (°C or °F) |
| `humidity` | Indoor humidity sensor (%) |
| `outside` | Outdoor temperature sensor |
| `outside_humidity` | Outdoor humidity sensor (%) |
| `surface` | Measured surface temperature sensor |
| `glazing` | Approximate single, double or triple glazing |
| `factor` | Thermal surface factor (0.7) |
| `humid_limit` | Relative humidity threshold (70%) |
| `humid_hours` | Cumulative exposure alert (6 hours) |

## Ranked rooms and humidity history

```yaml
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

Rooms inherit top-level settings. Measured glass temperature wins, then optional approximate glazing presets (single 0.35, double 0.7, triple 0.85), then factor. The header follows the highest risk, breaking ties by sustained humidity and smallest margin. Each room shows its margin and humidity. Outdoor dew point at least 1 °C lower favours ventilation when needed.

Recorder history is requested in one batch every five minutes. The bar shows hours above the threshold over the last 24 h. Missing readings reduce coverage. Six cumulative hours by default trigger a dampness indicator. These are adjustable screening thresholds, not a medical assessment or a forecast.

## Screenshots

Additional views with simulated data.

| Light | Dark |
|---|---|
| <img src="screenshots/card-narrow.png" alt="card-narrow light" width="400"> | <img src="screenshots/card-narrow-dark.png" alt="card-narrow dark" width="400"> |

## How it works

Set `surface` to a glass temperature sensor for better accuracy. Otherwise the estimate is outdoor temperature plus `factor` times the indoor–outdoor difference. Calibrate this approximate factor (0–1) against a measured surface. Inputs in °F are converted to °C. Humidity must be in percent.

The Magnus approximation gives the dew point. At or below it, condensation is possible. A margin below 3 °C is a warning. This estimate cannot diagnose mould.

## Development

Use Node.js 22. The build reads the module order from `src/index.js` and creates `dist/condensation-card.js`. Generated files stay out of Git.

```sh
npm ci
npm run check
npm test
npx playwright install chromium
npm run screenshots
python3 scripts/check_screenshots.py
```

Set `CHROME_CHANNEL=chrome` to use an installed Chrome browser. The screenshots use local mock states only.

### Releasing

Keep the version in package.json, package-lock.json and CHANGELOG.md aligned. Attach the built JavaScript file to the matching GitHub release.

## Translations

| Language | Source |
|---|---|
| English | [en.js](src/i18n/en.js) |
| Français | [fr.js](src/i18n/fr.js) |

Use the same keys in each dictionary and register new languages in [strings.js](src/i18n/strings.js).

## Credits

Shared card tooling and layout conventions from [juju35’s Water Softener Card](https://github.com/juju35/ha-water-softener-card).

## License

[MIT](LICENSE)

## Support

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
