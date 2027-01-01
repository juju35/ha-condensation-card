# Changelog

## 1.2.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.1.1 - 2027-01-01

### Fixes
- **Header icon**: the card now shows a Material Design icon, as on the other cards.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.0 - 2026-12-19

### Features

- Illustrated header reworked: papered wall with window light spill and drifting vapour, a curtained window with outdoor view (sun or moon), fog that thickens with the risk, more droplets sliding down with streaks, mould spots at high risk, a potted plant on the sill and a wooden floor bar.
- Header animations loop seamlessly over 4 s (negative delays, periods dividing 4 s); README GIFs now cover the full loop.

## 1.0.1 - 2026-12-17

### Fixes

- The 24-hour warning describes past exposure. The current surface margin and current humidity determine the advice. A room that has dried out can retain the historical warning without a recommendation to dehumidify.

## 1.0.0 - 2026-12-17

### Fixes

- Replace the README header icon with the official tinted MDI badge (`mdi:water-percent`) and align all `README.md` sections with the card family.
- Add release, release-notes, branch cleanup and stale workflows (`.github/workflows/release.yml` and helpers).
- Include domain condensation animations and generated GIF previews in documentation.

## 0.1.0 - 2026-12-17

### Features

- Compare indoor dew point with a measured or estimated window temperature.
- Add light and dark illustrations, a visual editor and English and French translations.
