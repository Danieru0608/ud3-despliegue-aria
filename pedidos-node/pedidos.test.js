const test = require("node:test");
const assert = require("node:assert/strict");
const { precios, calcularTotal } = require("./precios");

test("la carta contiene café", () => {
  assert.ok(Object.hasOwn(precios, "cafe"));
});

test("calcula correctamente el total", () => {
  assert.equal(calcularTotal("cafe", 3), 4.5);
});

test("rechaza cantidades no válidas", () => {
  assert.throws(() => calcularTotal("cafe", 0));
});
