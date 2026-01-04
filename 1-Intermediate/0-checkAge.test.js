const checkAge = require("./0-checkAge");

describe("check age func", () => {
  test("check undifined", () => {
    expect(checkAge(17)).toBeUndefined();
  });

  test("check not to be undifined", () => {
    expect(checkAge(19)).not.toBeUndefined();
    expect(checkAge(19)).toBe("You are eligible");
  });
});
