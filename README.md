# Amer Karim - Resistivity and Wires

The resistance of a wire, as a working page: the area of a round wire from its diameter, the resistance from
the resistivity, the length and the area, the resistivity worked back out of a lab measurement with the metal
it matches, and the length of wire a wanted resistance needs.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **R = rho L / A** for the seven metals on the sheet, with the area shown so the units are never a mystery.
- **A lab measurement**: `rho = R A / L`, then the closest metal in the table and the percentage error
  against it, which is exactly what the practical report asks for.
- **The inverse questions**: the length or the area a wanted resistance needs, checked by feeding the answer
  back into the resistance formula.
- **The resistivity table** beside the calculator.
- Refusals: a zero diameter, length or resistance, an unknown metal and text that is not a number all raise a
  clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the material table and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/resistivity.test.mjs` - the suite.

## License

MIT, Amer Karim.