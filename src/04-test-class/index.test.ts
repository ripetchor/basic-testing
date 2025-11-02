// Uncomment the code below and write your tests
import { random } from 'lodash';

import { getBankAccount, type BankAccount } from '.';

jest.mock('lodash');

const balance = 100;

let account: BankAccount | null = null;

beforeEach(() => {
  account = getBankAccount(balance);
});

afterEach(() => {
  account = null;
  jest.clearAllMocks();
});

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    expect(account?.getBalance()).toBe(balance);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => account?.withdraw(999)).toThrow();
    expect(() => account?.withdraw(999)).toThrow(
      `Insufficient funds: cannot withdraw more than ${balance}`,
    );
  });

  test('should throw error when transferring more than balance', () => {
    expect(() => account?.transfer(999, getBankAccount(1))).toThrow();
    expect(() => account?.transfer(999, getBankAccount(1))).toThrow(
      `Insufficient funds: cannot withdraw more than ${balance}`,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => account?.transfer(999, account)).toThrow();
    expect(() => account?.transfer(999, account)).toThrow('Transfer failed');
  });

  test('should deposit money', () => {
    account?.deposit(10);

    expect(account?.getBalance()).toBe(balance + 10);
  });

  test('should withdraw money', () => {
    account?.withdraw(10);

    expect(account?.getBalance()).toBe(balance - 10);
  });

  test('should transfer money', () => {
    const accToTransfer = getBankAccount(0);

    account?.transfer(10, accToTransfer);

    expect(account?.getBalance()).toBe(balance - 10);
    expect(accToTransfer.getBalance()).toBe(10);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const balance = (random as jest.Mock).mockReturnValue(10);

    expect(account?.fetchBalance()).resolves.toBe(balance());
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const balance = (random as jest.Mock).mockReturnValue(10);

    await account?.synchronizeBalance();

    expect(account?.fetchBalance()).resolves.toBe(balance());
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    (random as jest.Mock).mockReturnValue(0);

    expect(() => account?.synchronizeBalance()).rejects.toThrow(
      'Synchronization failed',
    );
  });
});
