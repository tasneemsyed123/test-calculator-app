const calc = require("../src/calc");

describe("Addition", () => {
  test("5 + 3 = 8",  () => expect(calc.add(5, 3)).toBe(8));
  test("0 + 0 = 0",  () => expect(calc.add(0, 0)).toBe(0));
  test("-1 + 1 = 0", () => expect(calc.add(-1, 1)).toBe(0));
});

describe("Subtraction", () => {
  test("10 - 3 = 7", () => expect(calc.subtract(10, 3)).toBe(7));
  test("0 - 5 = -5", () => expect(calc.subtract(0, 5)).toBe(-5));
});

describe("Multiplication", () => {
  test("4 * 5 = 20",  () => expect(calc.multiply(4, 5)).toBe(20));
  test("0 * 99 = 0",  () => expect(calc.multiply(0, 99)).toBe(0));
});

describe("Division", () => {
  test("10 / 2 = 5",         () => expect(calc.divide(10, 2)).toBe(5));
  test("divide by 0 throws", () => expect(() => calc.divide(5, 0)).toThrow("Cannot divide by zero"));
});
