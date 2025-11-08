import axios from 'axios';

import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: <T extends (...params: unknown[]) => unknown>(fn: T) => fn,
}));

describe('throttledGetDataFromApi', () => {
  const mockCreate = axios.create as jest.Mock;
  const mockGet = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate.mockReturnValue({ get: mockGet });
  });

  test('should create axios instance with correct baseURL', async () => {
    mockGet.mockResolvedValueOnce({ data: {} });

    await throttledGetDataFromApi('/posts');

    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    mockGet.mockResolvedValueOnce({ data: {} });

    await throttledGetDataFromApi('/comments');

    expect(mockGet).toHaveBeenCalledWith('/comments');
  });

  test('should return response data', async () => {
    const mockData = { id: 1, title: 'foo' };
    mockGet.mockResolvedValueOnce({ data: mockData });

    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toEqual(mockData);
  });
});
