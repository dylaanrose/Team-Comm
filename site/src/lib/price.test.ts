import assert from "node:assert/strict";
import { test } from "node:test";
import { discounted, euro, offOf } from "./price.ts";

test("prix et remises", () => {
  assert.equal(euro(45), "45 €");
  assert.equal(euro(1490), "1 490 €");
  assert.equal(discounted(290, offOf("mois")), 290);
  assert.equal(discounted(290, offOf("demi")), 275);
  assert.equal(discounted(690, offOf("saison")), 586);
  assert.equal(discounted(890, 20), 712);
});
