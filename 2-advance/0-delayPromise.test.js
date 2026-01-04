const delayPromise = require("./0-delayPromise");

test("should fetch data correctly with await", async () => {
  const startTime = Date.now();

  await delayPromise(2);

  const endTime = Date.now();
  const duration = endTime - startTime;

  expect(duration).toBeGreaterThanOrEqual(1000);
});

test("should fetch data correctly", async () => {
  await expect(delayPromise(2)).resolves.toEqual({ id: 2, name: "User 2" });
});
