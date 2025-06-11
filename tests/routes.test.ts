import request from 'supertest';
import express from 'express';
import { registerRoutes } from '../server/routes';
import { storage } from '../server/storage';
import { vi } from 'vitest';

describe('server routes', () => {
  const app = express();
  app.use(express.json());

  beforeAll(async () => {
    await registerRoutes(app);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  it('GET /api/now.json', async () => {
    vi.spyOn(storage, 'fetchLatestTechForPalestineData').mockResolvedValue({
      id: 1,
      gazaKilledTotal: 10,
      gazaKilledChildren: 2,
      gazaKilledWomen: 3,
      gazaInjuredTotal: 20,
      westBankKilledTotal: 1,
      lastDailyUpdate: '2025-06-05',
      timestamp: new Date(),
    });

    const res = await request(app).get('/api/now.json');
    expect(res.status).toBe(200);
    expect(res.body.gaza.killed.total).toBe(10);
    expect(res.body.westBank.killed.total).toBe(1);
  });

  it('GET /api/casualty-data', async () => {
    vi.spyOn(storage, 'fetchLatestTechForPalestineData').mockResolvedValue({
      id: 1,
      gazaKilledTotal: 5,
      gazaKilledChildren: 1,
      gazaKilledWomen: 1,
      gazaInjuredTotal: 8,
      westBankKilledTotal: 0,
      lastDailyUpdate: '2025-06-05',
      timestamp: new Date(),
    });

    const res = await request(app).get('/api/casualty-data');
    expect(res.status).toBe(200);
    expect(res.body.gazaKilledTotal).toBe(5);
  });
});
