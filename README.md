# Condensation

Compare indoor dew point with a measured or estimated window temperature. English and French UI with a visual editor.

![Example with simulated data](preview.png)

## Install

Add this repository as a custom dashboard repository in HACS, or copy
`dist/condensation-card.js` into `config/www/` and register `/local/condensation-card.js` as a JavaScript module in Dashboard resources. Reload the browser.

## Example

```yaml
type: custom:condensation-card
temperature: sensor.living_temperature
humidity: sensor.living_humidity
outside: sensor.outdoor_temperature
factor: 0.7
```

Set `surface` to a glass temperature sensor for better accuracy. Otherwise the estimate is outdoor temperature plus `factor` times the indoor–outdoor difference. Calibrate this approximate factor (0–1) against a measured surface. Inputs in °F are converted to °C. Humidity must be in percent.

The Magnus approximation gives the dew point. At or below it, condensation is possible. A margin below 3 °C is a warning. This snapshot does not diagnose mould or track past exposure.

Override the heading with `title`. Duplicate the card for additional targets.
All calculations run in the browser while the dashboard is open.

## Development

Use Node.js 20 or later. No dependencies. Run `npm test` and `npm run build` and commit the regenerated file in `dist/`.

## Narrow layout in dark mode

![Dark preview with simulated data](dark.png)
