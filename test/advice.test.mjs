import test from "node:test";
import assert from "node:assert/strict";
globalThis.HTMLElement = class {
  isConnected = true;
  attachShadow() {
    this.shadowRoot = { innerHTML: "" };
  }
};
const { Card } = await import("../src/cards.js");
const sensor = (state, attributes = {}) => ({ state, attributes });
const hass = {
  language: "en",
  themes: { darkMode: false },
  config: { time_zone: "UTC" },
};
test("a recovered room retains its historical warning without a drying recommendation", () => {
  const card = new Card();
  card.setConfig({
    temperature: "t",
    humidity: "rh",
    surface: "glass",
    humid_limit: 70,
    humid_hours: 6,
  });
  card.history = {
    rh: [
      {
        state: "80",
        last_changed: new Date(Date.now() - 12 * 3600000).toISOString(),
      },
      {
        state: "25",
        last_changed: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
  };
  const states = { t: sensor(22), rh: sensor(25), glass: sensor(19) };
  card.hass = { ...hass, states };
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Prolonged humidity/);
  assert.match(html, /Stable conditions/);
  assert.doesNotMatch(html, /dehumidify/i);
  states.rh = sensor(75);
  states.glass = sensor(23);
  card.hass = { ...hass, states };
  assert.match(card.shadowRoot.innerHTML, /Reduce steam/);
});
