const getAverage = require("./1-getAverage")

describe('getAverage func', () => {
    test('average should be greater than 5', () => {
        expect(getAverage(6,7,6)).toBeGreaterThan(5)
    });
    test('average should be less than 5', () => {
        expect(getAverage(2,3,4)).toBeLessThan(5)        
    });
    test('average should be equal to 5', () => {
        expect(getAverage(4,5,6)).toBe(5)        
    });
});