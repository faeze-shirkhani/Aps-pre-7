const isTruthyOrFalsy = require("./0-isTruthyOrFalsy");

test("test truthy values", () => {
  expect(isTruthyOrFalsy(2)).toBeTruthy();
});

test("test falsy values", () => {
  expect(isTruthyOrFalsy("")).toBeFalsy();
});
