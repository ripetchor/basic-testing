// Uncomment the code below and write your tests
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

import { doStuffByInterval, doStuffByTimeout, readFileAsynchronously } from '.';

jest.mock('fs');
jest.mock('fs/promises');
jest.mock('path');

describe('doStuffByTimeout', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const setTimeoutSpy = jest.spyOn(globalThis, 'setTimeout');
    const mockCallback = jest.fn();

    doStuffByTimeout(mockCallback, 333);

    expect(setTimeoutSpy).toHaveBeenCalledWith(mockCallback, 333);

    setTimeoutSpy.mockRestore();
  });

  test('should call callback only after timeout', () => {
    const mockCallback = jest.fn();

    doStuffByTimeout(mockCallback, 333);

    expect(mockCallback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(333);

    expect(mockCallback).toHaveBeenCalled();
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const setTimeoutSpy = jest.spyOn(globalThis, 'setInterval');
    const mockCallback = jest.fn();

    doStuffByInterval(mockCallback, 333);

    expect(setTimeoutSpy).toHaveBeenCalledWith(mockCallback, 333);

    setTimeoutSpy.mockRestore();
  });

  test('should call callback multiple times after multiple intervals', () => {
    const mockCallback = jest.fn();

    doStuffByInterval(mockCallback, 100);

    expect(mockCallback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);

    expect(mockCallback).toHaveBeenCalledTimes(5);
  });
});

describe('readFileAsynchronously', () => {
  const mockJoin = join as jest.Mock;
  const mockExistsSync = existsSync as jest.Mock;
  const mockReadFile = readFile as jest.Mock;

  test('should call join with pathToFile', async () => {
    const testPath = '/test/path';

    mockJoin.mockReturnValue(testPath);

    await readFileAsynchronously(testPath);

    expect(mockJoin).toHaveBeenCalledWith(__dirname, testPath);
  });

  test('should return null if file does not exist', async () => {
    const testPath = '/test/path';

    mockJoin.mockReturnValue(testPath);
    mockExistsSync.mockReturnValue(false);

    const result = await readFileAsynchronously(testPath);

    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const testPath = '/test/path';
    const testContent = 'Test content';

    mockJoin.mockReturnValue(testPath);
    mockExistsSync.mockReturnValue(true);
    mockReadFile.mockResolvedValue(testContent);

    const result = await readFileAsynchronously(testPath);

    expect(result).toBe(testContent);
  });
});
