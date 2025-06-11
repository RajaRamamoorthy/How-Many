import { MemStorage } from '../server/storage';
import { vi } from 'vitest';

describe('MemStorage', () => {
  it('stores and retrieves TechForPalestine data', async () => {
    const storage = new MemStorage();
    const updated = await storage.updateTechForPalestineData({
      gazaKilledTotal: 1,
      gazaKilledChildren: 0,
      gazaKilledWomen: 0,
      gazaInjuredTotal: 2,
      westBankKilledTotal: 0,
      lastDailyUpdate: '2025-06-05',
    });

    const fetched = await storage.getTechForPalestineData();
    expect(fetched).toEqual(updated);
  });

  it('fetchLatestTechForPalestineData uses fetch', async () => {
    const storage = new MemStorage();
    const mockResponse = {
      gaza: {
        last_update: '2025-06-05',
        killed: { total: 5, children: 1, women: 2 },
        injured: { total: 10 },
      },
      west_bank: {
        last_update: '2025-06-05',
        killed: { total: 0, children: 0 },
        injured: { total: 0 },
      },
    };

    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify(mockResponse), { status: 200 })
    );
    vi.stubGlobal('fetch', fetchMock);

    const data = await storage.fetchLatestTechForPalestineData();
    expect(data.gazaKilledTotal).toBe(5);
    expect(fetchMock).toHaveBeenCalled();

    vi.unstubAllGlobals();
  });
});
