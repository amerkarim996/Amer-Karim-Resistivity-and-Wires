import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const R = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the area of a round wire from its diameter", () => {
  close(R.areaFromDiameter(0.001), Math.PI * 1e-6 / 4, 1e-18, "a millimetre across");
  close(R.diameterFromArea(Math.PI * 1e-6 / 4), 0.001, 1e-15, "and back");
  assert.throws(() => R.areaFromDiameter(0), /أكبر من صفر/);
});

test("the resistance of a wire, R = rho L / A", () => {
  const area = R.areaFromDiameter(0.001);
  const r = R.resistanceOf('copper', 1, area);
  close(r, 1.7e-8 * 1 / area, 1e-12, "a metre of one millimetre copper");
  assert.ok(r < 0.03, "which is a few hundredths of an ohm");
  close(R.resistanceOf('nichrome', 1, area) / r, 1.1e-6 / 1.7e-8, 1e-6, "nichrome is much worse than copper");
});

test("the resistivity measured in the lab, and the material it matches", () => {
  const area = R.areaFromDiameter(0.001);
  const rho = R.resistivityFromLab(0.0216, area, 1);
  const guess = R.identify(rho);
  assert.equal(guess.key, 'copper', "0.0216 ohm on a metre of one millimetre wire is copper");
  assert.ok(guess.errorPercent < 2, "and it matches within a couple of percent");
  close(R.identify(1.1e-6).rho, 1.1e-6, 1e-18, "nichrome is recognised exactly");
});

test("the length and the area a wanted resistance needs", () => {
  const area = R.areaFromDiameter(0.001);
  const length = R.lengthForResistance(1.7e-8, 0.017, area);
  close(length, 0.017 * area / 1.7e-8, 1e-12, "the length for seventeen milliohms");
  const needArea = R.areaForResistance(1.7e-8, 0.017, 1);
  close(needArea, 1.7e-8 / 0.017, 1e-18, "and the area for the same in one metre");
  close(R.resistance(1.7e-8, length, area), 0.017, 1e-12, "which gives the resistance back");
});

test("the materials table and its refusals", () => {
  close(R.material('Copper').rho, 1.7e-8, 1e-20, "case-insensitive");
  assert.equal(R.material('nichrome').nameAr, 'نيكروم');
  assert.throws(() => R.material('gold'), /مش في الجدول/);
  assert.equal(R.list().length, Object.keys(R.MATERIALS).length);
});

test("bad input is refused, not guessed", () => {
  assert.throws(() => R.resistance(0, 1, 1e-6), /أكبر من صفر/);
  assert.throws(() => R.resistanceOf('gold', 1, 1e-6), /مش في الجدول/);
  assert.throws(() => R.resistivityFromLab("abc", 1e-6, 1), /مش رقم/);
  assert.throws(() => R.lengthForResistance(1.7e-8, 0, 1e-6), /أكبر من صفر/);
});