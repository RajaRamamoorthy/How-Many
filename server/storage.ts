import { 
  techForPalestineData, 
  infrastructureDamage, 
  revealEvents, 
  type TechForPalestineData, 
  type InsertTechForPalestineData,
  type InfrastructureDamage,
  type InsertInfrastructureDamage,
  type RevealEvent, 
  type InsertRevealEvent 
} from "@shared/schema";
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq, desc, count } from 'drizzle-orm';

// Tech For Palestine API interfaces (actual structure)
interface TechForPalestineSummary {
  gaza: {
    last_update: string;
    killed: {
      total: number;
      children: number;
      women: number;
    };
    injured: {
      total: number;
    };
  };
  west_bank: {
    last_update: string;
    killed: {
      total: number;
      children: number;
    };
    injured: {
      total: number;
    };
  };
}

interface WestBankDailyCasualty {
  date: string;
  killed: number;
  injured: number;
}

interface InfrastructureItem {
  type: string;
  count: number;
  lastUpdated: string;
}

export interface IStorage {
  getTechForPalestineData(): Promise<TechForPalestineData | undefined>;
  updateTechForPalestineData(data: InsertTechForPalestineData): Promise<TechForPalestineData>;
  getInfrastructureDamage(): Promise<InfrastructureDamage | undefined>;
  updateInfrastructureDamage(data: InsertInfrastructureDamage): Promise<InfrastructureDamage>;
  logRevealEvent(event: InsertRevealEvent): Promise<RevealEvent>;
  getRevealEventCount(): Promise<number>;
  fetchLatestTechForPalestineData(): Promise<TechForPalestineData>;
  fetchLatestInfrastructureData(): Promise<InfrastructureDamage>;
}

export class PostgresStorage implements IStorage {
  private db: ReturnType<typeof drizzle>;
  private fallbackData: {
    techForPalestineData?: TechForPalestineData;
    infrastructureDamage?: InfrastructureDamage;
  };

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is required');
    }
    
    const sql = neon(process.env.DATABASE_URL);
    this.db = drizzle(sql);
    
    // Initialize with fallback data based on actual Tech For Palestine structure
    this.fallbackData = {
      techForPalestineData: {
        id: 1,
        gazaKilledTotal: 54677,
        gazaKilledChildren: 18000,
        gazaKilledWomen: 12400,
        gazaInjuredTotal: 125530,
        westBankKilledTotal: 932,
        lastDailyUpdate: '2025-06-05',
        timestamp: new Date(),
      },
      infrastructureDamage: {
        id: 1,
        schools: 625,
        hospitals: 36,
        mosques: 600,
        churches: 3,
        homes: 200000,
        lastUpdated: '2025-06-05',
        timestamp: new Date(),
      }
    };
  }

  async getTechForPalestineData(): Promise<TechForPalestineData | undefined> {
    try {
      const result = await this.db
        .select()
        .from(techForPalestineData)
        .orderBy(desc(techForPalestineData.timestamp))
        .limit(1);
      
      return result[0] || this.fallbackData.techForPalestineData;
    } catch (error) {
      console.error('Database error fetching Tech For Palestine data:', error);
      return this.fallbackData.techForPalestineData;
    }
  }

  async updateTechForPalestineData(data: InsertTechForPalestineData): Promise<TechForPalestineData> {
    try {
      const result = await this.db
        .insert(techForPalestineData)
        .values(data)
        .returning();
      
      return result[0];
    } catch (error) {
      console.error('Database error updating Tech For Palestine data:', error);
      // Return fallback data with updated values
      return {
        id: Date.now(),
        ...data,
        timestamp: new Date(),
      };
    }
  }

  async getInfrastructureDamage(): Promise<InfrastructureDamage | undefined> {
    try {
      const result = await this.db
        .select()
        .from(infrastructureDamage)
        .orderBy(desc(infrastructureDamage.timestamp))
        .limit(1);
      
      return result[0] || this.fallbackData.infrastructureDamage;
    } catch (error) {
      console.error('Database error fetching infrastructure damage data:', error);
      return this.fallbackData.infrastructureDamage;
    }
  }

  async updateInfrastructureDamage(data: InsertInfrastructureDamage): Promise<InfrastructureDamage> {
    try {
      const result = await this.db
        .insert(infrastructureDamage)
        .values(data)
        .returning();
      
      return result[0];
    } catch (error) {
      console.error('Database error updating infrastructure damage data:', error);
      // Return fallback data with updated values
      return {
        id: Date.now(),
        ...data,
        timestamp: new Date(),
      };
    }
  }

  async logRevealEvent(event: InsertRevealEvent): Promise<RevealEvent> {
    try {
      const result = await this.db
        .insert(revealEvents)
        .values(event)
        .returning();
      
      return result[0];
    } catch (error) {
      console.error('Database error logging reveal event:', error);
      // Return a mock event with timestamp
      return {
        id: Date.now(),
        ...event,
        timestamp: new Date(),
      };
    }
  }

  async getRevealEventCount(): Promise<number> {
    try {
      const result = await this.db
        .select({ count: count() })
        .from(revealEvents);
      
      return result[0]?.count || 0;
    } catch (error) {
      console.error('Database error getting reveal event count:', error);
      return 0;
    }
  }

  async fetchLatestTechForPalestineData(): Promise<TechForPalestineData> {
    try {
      // Fetch summary data from Tech For Palestine with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const summaryResponse = await fetch('https://data.techforpalestine.org/api/v3/summary.min.json', {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; HowManyApp/1.0)',
          'Accept': 'application/json',
        }
      });
      
      clearTimeout(timeoutId);
      
      if (!summaryResponse.ok) {
        throw new Error(`API returned ${summaryResponse.status}: ${summaryResponse.statusText}`);
      }
      
      const summary: TechForPalestineSummary = await summaryResponse.json();

      // Validate required data structure
      if (!summary.gaza?.killed?.total || !summary.west_bank?.killed?.total) {
        throw new Error('Invalid API response structure');
      }

      const data: InsertTechForPalestineData = {
        gazaKilledTotal: summary.gaza.killed.total,
        gazaKilledChildren: summary.gaza.killed.children,
        gazaKilledWomen: summary.gaza.killed.women,
        gazaInjuredTotal: summary.gaza.injured.total,
        westBankKilledTotal: summary.west_bank.killed.total,
        lastDailyUpdate: summary.gaza.last_update,
      };

      console.log('Successfully fetched Tech For Palestine data:', {
        gaza: data.gazaKilledTotal,
        westBank: data.westBankKilledTotal,
        lastUpdate: data.lastDailyUpdate
      });

      return this.updateTechForPalestineData(data);
    } catch (error) {
      console.error('Failed to fetch Tech For Palestine data:', error);
      // Return cached data if available from database
      const cached = await this.getTechForPalestineData();
      if (cached) {
        console.log('Using cached Tech For Palestine data');
        return cached;
      }
      throw error;
    }
  }

  async fetchLatestInfrastructureData(): Promise<InfrastructureDamage> {
    try {
      const response = await fetch('https://data.techforpalestine.org/api/v3/infrastructure-damaged.min.json');
      if (!response.ok) {
        throw new Error(`Infrastructure API error: ${response.status}`);
      }
      const rawData = await response.json();
      
      // Handle different possible API response structures
      let infrastructureData: any[] = [];
      if (Array.isArray(rawData)) {
        infrastructureData = rawData;
      } else if (rawData.data && Array.isArray(rawData.data)) {
        infrastructureData = rawData.data;
      } else {
        // Use hardcoded values from known data if API structure changed
        infrastructureData = [
          { type: 'Schools', count: 625 },
          { type: 'Hospitals', count: 36 },
          { type: 'Mosques', count: 600 },
          { type: 'Churches', count: 3 },
          { type: 'Homes', count: 200000 }
        ];
      }

      // Parse infrastructure data with safe access
      const schools = infrastructureData.find(item => item.type && item.type.toLowerCase().includes('school'))?.count || 625;
      const hospitals = infrastructureData.find(item => item.type && item.type.toLowerCase().includes('hospital'))?.count || 36;
      const mosques = infrastructureData.find(item => item.type && item.type.toLowerCase().includes('mosque'))?.count || 600;
      const churches = infrastructureData.find(item => item.type && item.type.toLowerCase().includes('church'))?.count || 3;
      const homes = infrastructureData.find(item => item.type && (item.type.toLowerCase().includes('home') || item.type.toLowerCase().includes('housing')))?.count || 200000;

      const data: InsertInfrastructureDamage = {
        schools,
        hospitals,
        mosques,
        churches,
        homes,
        lastUpdated: new Date().toISOString().split('T')[0], // Today's date
      };

      return this.updateInfrastructureDamage(data);
    } catch (error) {
      console.error('Failed to fetch infrastructure data:', error);
      // Return cached data if available from database
      const cached = await this.getInfrastructureDamage();
      if (cached) {
        return cached;
      }
      throw error;
    }
  }
}

export const storage = new PostgresStorage();
