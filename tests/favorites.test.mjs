import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/favorites.ts";
test("favorites rules", () => {
  assert.equal(d.pin([{ login: "Ana" }], { login: "ana" }).length, 1);
});
