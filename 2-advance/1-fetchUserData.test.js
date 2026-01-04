const fetchUserData = require("./1-fetchUserData");

it("should get data correctly by mock fetch", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    json: () => ({ id: 1, name: "faeze" }),
  });

  const data = await fetchUserData(1);

  expect(data.name).toBe("faeze");
  expect(global.fetch).toHaveBeenCalledWith(
    "https://jsonplaceholder.typicode.com/users/1"
  );
});
