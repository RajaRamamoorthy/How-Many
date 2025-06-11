import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { MemStorage } from '../server/storage';

describe('MemStorage.fetchLatestTechForPalestineData', () => {
  let storage: MemStorage;

  const summaryResponse = {
    gaza: {
      last_update: '2025-06-10',
      killed: {
        total: 1000,
        children: 400,
        women: 300,
      },
      injured: {
        total: 2000,
      },
    },
    west_bank: {
      last_update: '2025-06-10',
      killed: {
        total: 10,
        children: 2,
      },
      injured: {
        total: 5,
      },
    },
  };

  beforeEach(() => {
    storage = new MemStorage();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(summaryResponse)
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('updates the store with fetched data', async () => {
    const result = await storage.fetchLatestTechForPalestineData();
    expect(result.gazaKilledTotal).toBe(summaryResponse.gaza.killed.total);
    expect(result.westBankKilledTotal).toBe(summaryResponse.west_bank.killed.total);
  });

  it('returns cached data when fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('fail')));
    const cached = await storage.fetchLatestTechForPalestineData();
    expect(cached).toBeDefined();
  });

  it('skips network call after a recent failure', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('fail'));
    vi.stubGlobal('fetch', fetchMock);
    await storage.fetchLatestTechForPalestineData();
    fetchMock.mockClear();
    await storage.fetchLatestTechForPalestineData();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
