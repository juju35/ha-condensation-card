import test from "node:test";
import assert from "node:assert/strict";
import { calculate as calc } from "../src/condensation-math.js";
test("dew point", () =>
  assert.ok(Math.abs(calc(20, 50, 12, 0, 0.7).dew - 9.26) < 0.05));
test("cold glass", () => assert.equal(calc(20, 80, 10, 0, 0.7).risk, 2));
test("estimate", () => assert.equal(calc(20, 50, NaN, 0, 0.7).s, 14));
test("invalid", () => assert.equal(calc(20, 0, 10, 1, 0.7), null));

import { humidTime, advice } from "../src/condensation-math.js";
test("unknown periods do not count", () => {
  const p = (hour, state) => ({
    last_changed: new Date(hour * 3600000).toISOString(),
    state,
  });
  assert.deepEqual(
    humidTime([p(-1, 75), p(6, "unknown"), p(18, 50)], 86400000, 70),
    { known: 12, wet: 6 },
  );
});
test("cold humid outside air can be drier", () =>
  assert.equal(advice(calc(22, 80, 10, 5, 0.7), false, 5, 95), "air"));
test("avoid damp outside air", () =>
  assert.equal(advice(calc(22, 80, 10, 5, 0.7), false, 29, 95), "warm"));
