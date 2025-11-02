// Uncomment the code below and write your tests
import {
  rejectCustomError,
  resolveValue,
  throwCustomError,
  throwError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const actual1 = await resolveValue(1);
    const expected1 = 1;

    expect(actual1).toBe(expected1);

    const actual2 = resolveValue(2);
    const expected2 = 2;

    expect(actual2).resolves.toBe(expected2);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    expect(() => throwError('Foo')).toThrow('Foo');
    expect(() => throwError('Bar')).toThrow('Bar');
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow();
    expect(() => throwCustomError()).toThrow(
      'This is my awesome custom error!',
    );
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    expect(rejectCustomError()).rejects.toThrow();
    expect(rejectCustomError()).rejects.toThrow(
      'This is my awesome custom error!',
    );
  });
});
