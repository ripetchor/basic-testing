// Uncomment the code below and write your tests
import { simpleCalculator } from '01-simple-tests';
import { Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },

  { a: 10, b: 2, action: Action.Subtract, expected: 8 },
  { a: 2, b: 2, action: Action.Subtract, expected: 0 },
  { a: 3, b: 2, action: Action.Subtract, expected: 1 },

  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 8, b: 2, action: Action.Divide, expected: 4 },
  { a: 20, b: 4, action: Action.Divide, expected: 5 },

  { a: 10, b: 2, action: Action.Multiply, expected: 20 },
  { a: 8, b: 2, action: Action.Multiply, expected: 16 },
  { a: 20, b: 4, action: Action.Multiply, expected: 80 },

  { a: 10, b: 2, action: Action.Exponentiate, expected: 100 },
  { a: 8, b: 2, action: Action.Exponentiate, expected: 64 },
  { a: 5, b: 4, action: Action.Exponentiate, expected: 625 },

  { a: 10, b: 2, action: undefined, expected: null },
  { a: 8, b: 2, action: [], expected: null },
  { a: 5, b: 4, action: {}, expected: null },

  { a: [], b: 2, action: Action.Add, expected: null },
  { a: {}, b: 2, action: Action.Divide, expected: null },
  { a: 5, b: [1, 2, 3], action: Action.Subtract, expected: null },
  { a: [], b: 2, action: Action.Add, expected: null },
  { a: () => {}, b: 2, action: Action.Divide, expected: null },
  { a: undefined, b: null, action: Action.Subtract, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should return "$expected" for "$a $action $b"',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
