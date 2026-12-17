import test from "node:test";
import assert from "node:assert/strict";
import { calculate as calc } from "../src/model.js";
test("dew point", () =>
  assert.ok(Math.abs(calc(20, 50, 12, 0, 0.7).dew - 9.26) < 0.05));
test("cold glass", () => assert.equal(calc(20, 80, 10, 0, 0.7).risk, 2));
test("estimate", () => assert.equal(calc(20, 50, NaN, 0, 0.7).s, 14));
test("invalid", () => assert.equal(calc(20, 0, 10, 1, 0.7), null));
