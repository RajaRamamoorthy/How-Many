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

// Tech For Palestine API interfaces
interface TechForPalestineSummary {
  killed: {
    total: number;
    children: number;
    women: number;
  };
  injured: {
    total: number;
  };
  lastDailyUpdate: string; // ISO date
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

export class MemStorage implements IStorage {
  private techForPalestineDataStore: TechForPalestineData | undefined;
  private infrastructureDamageStore: InfrastructureDamage | undefined;
  private revealEvents: Map<number, RevealEvent>;
  private currentId: number;
  private eventId: number;

  constructor() {
    this.revealEvents = new Map();
    this.currentId = 1;
    this.eventId = 1;
  }

  async getTechForPalestineData(): Promise<TechForPalestineData | undefined> {
    return this.techForPalestineDataStore;
  }

  async updateTechForPalestineData(data: InsertTechForPalestineData): Promise<TechForPalestineData> {
    this.techForPalestineDataStore = {
      id: this.currentId++,
      ...data,
      timestamp: new Date(),
    };
    return this.techForPalestineDataStore;
  }

  async getInfrastructureDamage(): Promise<InfrastructureDamage | undefined> {
    return this.infrastructureDamageStore;
  }

  async updateInfrastructureDamage(data: InsertInfrastructureDamage): Promise<InfrastructureDamage> {
    this.infrastructureDamageStore = {
      id: this.currentId++,
      ...data,
      timestamp: new Date(),
    };
    return this.infrastructureDamageStore;
  }

  async logRevealEvent(event: InsertRevealEvent): Promise<RevealEvent> {
    const id = this.eventId++;
    const revealEvent: RevealEvent = {
      ...event,
      id,
      timestamp: new Date(),
    };
    this.revealEvents.set(id, revealEvent);
    return revealEvent;
  }

  async getRevealEventCount(): Promise<number> {
    return this.revealEvents.size;
  }

  async fetchLatestTechForPalestineData(): Promise<TechForPalestineData> {
    try {
      // Fetch summary data
      const summaryResponse = await fetch('https://data.techforpalestine.org/api/v3/summary.min.json');
      if (!summaryResponse.ok) {
        throw new Error(`Summary API error: ${summaryResponse.status}`);
      }
      const summary: TechForPalestineSummary = await summaryResponse.json();

      // Fetch West Bank data
      const westBankResponse = await fetch('https://data.techforpalestine.org/api/v2/west_bank_daily.min.json');
      if (!westBankResponse.ok) {
        throw new Error(`West Bank API error: ${westBankResponse.status}`);
      }
      const westBankData: WestBankDailyCasualty[] = await westBankResponse.json();

      // Calculate West Bank total for the latest date
      const latestDate = summary.lastDailyUpdate;
      const westBankLatest = westBankData.find(entry => entry.date === latestDate);
      const westBankKilledTotal = westBankLatest?.killed || 0;

      const data: InsertTechForPalestineData = {
        gazaKilledTotal: summary.killed.total,
        gazaKilledChildren: summary.killed.children,
        gazaKilledWomen: summary.killed.women,
        gazaInjuredTotal: summary.injured.total,
        westBankKilledTotal,
        lastDailyUpdate: summary.lastDailyUpdate,
      };

      return this.updateTechForPalestineData(data);
    } catch (error) {
      console.error('Failed to fetch Tech For Palestine data:', error);
      // Return cached data if available
      if (this.techForPalestineDataStore) {
        return this.techForPalestineDataStore;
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
      const infrastructureData: InfrastructureItem[] = await response.json();

      // Parse infrastructure data
      const schools = infrastructureData.find(item => item.type.toLowerCase().includes('school'))?.count || 0;
      const hospitals = infrastructureData.find(item => item.type.toLowerCase().includes('hospital'))?.count || 0;
      const mosques = infrastructureData.find(item => item.type.toLowerCase().includes('mosque'))?.count || 0;
      const churches = infrastructureData.find(item => item.type.toLowerCase().includes('church'))?.count || 0;
      const homes = infrastructureData.find(item => item.type.toLowerCase().includes('home') || item.type.toLowerCase().includes('housing'))?.count || 0;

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
      // Return cached data if available
      if (this.infrastructureDamageStore) {
        return this.infrastructureDamageStore;
      }
      throw error;
    }
  }
}

export const storage = new MemStorage();
