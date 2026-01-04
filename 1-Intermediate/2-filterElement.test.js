const filterElement = require("./2-filterElement")

describe('filterElement func', () => {
    test('should return an empty array', () => {
        expect(filterElement([], "grape")).toEqual([])
    });

    test("should return all matching elements", () => {
        const arr = ["apple", "apple", "banana"]
        expect(filterElement(arr, "apple")).toEqual(["apple", "apple"])
        expect(filterElement(arr, "apple")).toHaveLength(2)
    });
});