const { expect } = require ('chai');
const {compareNumbers} = require("../app/compareNumbers.js");

describe('Compare Number functions', () => {
    it('Should return the large of the two numbers', () => {
        const result = compareNumbers(5,6);

        expect(result).to.equal(6);
    });
    it('Should return the large of the two numbers', () => {
        const result = compareNumbers(4,3);

        expect(result).to.equal(4);
    });
    it('Should return amounts are equal', () => {
        const result = compareNumbers(3,3);

        expect(result).to.equal("The amounts are equal");
    });
    it('Should return please enter a number in Value1', () => {
        const result = compareNumbers("a",5);

        expect(result).to.equal("Please enter a number in Value 1");
    });
    it('Should return Please enter a number in Value 2', () => {
    const result = compareNumbers(5,"a");

    expect(result).to.equal("Please enter a number in Value 2");
});
it('Should reject empty Value 1', () => {
    const result = compareNumbers("",5);

    expect(result).to.equal("Please enter a number in Value 1");
});

it('Should reject empty Value 2', () => {
    const result = compareNumbers(5,"");

    expect(result).to.equal("Please enter a number in Value 2");
});

it('Should return the larger number when Value 1 is negative', () => {
    const result = compareNumbers(-1,5);

    expect(result).to.equal(5);
});

it('Should reject a fraction in Value 1', () => {
    const result = compareNumbers("3/4",1);

    expect(result).to.equal("Please enter a number in Value 1");
});

it('Should reject a number containing a letter', () => {
    const result = compareNumbers("5b",3);

    expect(result).to.equal("Please enter a number in Value 1");
});
});