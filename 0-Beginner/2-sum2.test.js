const sum = require("./2-sum2")

test("should throw error when inputs are not numbers", () => {
    expect(()=> sum(2, "3")).toThrow(/Input must be numbers/i)
  
});

test("should return correct sum for valid numbers", () => {
  expect(sum(3, 3)).toBe(6);
});

test("test of negative numbers", () => {
  expect(sum(-1, 3)).toBe(2);
});