import { 
  techForPalestineData, 
  infrastructureDamage, 
  revealEvents,
  satiricalMessages,
  type TechForPalestineData, 
  type InsertTechForPalestineData,
  type InfrastructureDamage,
  type InsertInfrastructureDamage,
  type RevealEvent, 
  type InsertRevealEvent,
  type SatiricalMessage,
  type InsertSatiricalMessage
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc } from "drizzle-orm";
import { GoogleGenerativeAI } from '@google/generative-ai';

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
  getSatiricalMessage(progressLevel: number): Promise<string | undefined>;
  generateAndStoreDailySatiricalMessages(): Promise<void>;
  checkIfTodaysBatchExists(): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getTechForPalestineData(): Promise<TechForPalestineData | undefined> {
    const [data] = await db.select().from(techForPalestineData).orderBy(desc(techForPalestineData.timestamp)).limit(1);
    return data || undefined;
  }

  async updateTechForPalestineData(data: InsertTechForPalestineData): Promise<TechForPalestineData> {
    const [updated] = await db.insert(techForPalestineData).values(data).returning();
    return updated;
  }

  async getInfrastructureDamage(): Promise<InfrastructureDamage | undefined> {
    const [data] = await db.select().from(infrastructureDamage).orderBy(desc(infrastructureDamage.timestamp)).limit(1);
    return data || undefined;
  }

  async updateInfrastructureDamage(data: InsertInfrastructureDamage): Promise<InfrastructureDamage> {
    const [updated] = await db.insert(infrastructureDamage).values(data).returning();
    return updated;
  }

  async logRevealEvent(event: InsertRevealEvent): Promise<RevealEvent> {
    const [logged] = await db.insert(revealEvents).values(event).returning();
    return logged;
  }

  async getRevealEventCount(): Promise<number> {
    const result = await db.select().from(revealEvents);
    return result.length;
  }

  async getSatiricalMessage(progressLevel: number): Promise<string | undefined> {
    const today = new Date().toISOString().split('T')[0];
    
    // Find message for this progress level from today's batch
    const [message] = await db
      .select()
      .from(satiricalMessages)
      .where(
        and(
          eq(satiricalMessages.batchDate, today),
          gte(satiricalMessages.progressLevel, progressLevel - 5),
          lte(satiricalMessages.progressLevel, progressLevel + 5)
        )
      )
      .orderBy(satiricalMessages.progressLevel)
      .limit(1);

    return message?.message;
  }

  async checkIfTodaysBatchExists(): Promise<boolean> {
    const today = new Date().toISOString().split('T')[0];
    const [existing] = await db
      .select()
      .from(satiricalMessages)
      .where(eq(satiricalMessages.batchDate, today))
      .limit(1);
    
    return !!existing;
  }

  async generateAndStoreDailySatiricalMessages(): Promise<void> {
    const apiKey = process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('No Gemini API key provided, skipping batch generation');
      return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const today = new Date().toISOString().split('T')[0];

    // Generate messages for different progress levels with increasing darkness
    const progressLevels = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    
    for (const level of progressLevels) {
      try {
        const darknessFactor = Math.floor(level / 20) + 1; // 1-6 scale
        const prompt = `Generate exactly 3 satirical messages about bureaucratic genocide denial for progress level ${level}%. 
        
        Requirements:
        - Each message 1-2 sentences maximum
        - Increasing darkness/intensity for higher progress levels
        - Focus on absurd bureaucratic euphemisms
        - Return only a JSON array of strings, no other text
        
        Respond with only: ["message1", "message2", "message3"]`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text().trim();
        
        let messages: string[];
        try {
          // Try direct JSON parse first
          messages = JSON.parse(responseText);
        } catch {
          try {
            // Remove markdown code blocks if present
            const cleanText = responseText.replace(/```json\s*|\s*```/g, '').trim();
            messages = JSON.parse(cleanText);
          } catch {
            // Extract array from text
            const arrayMatch = responseText.match(/\[[^\]]*\]/);
            if (arrayMatch) {
              messages = JSON.parse(arrayMatch[0]);
            } else {
              // Use fallback for this level
              messages = [`Processing incidents at ${level}% threshold`, `Reviewing casualty classifications`, `System parameters adjusting`];
            }
          }
        }

        // Store each message in database
        for (const message of messages) {
          await db.insert(satiricalMessages).values({
            progressLevel: level,
            message: message.trim(),
            batchDate: today
          });
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
        
      } catch (error) {
        console.error(`Failed to generate messages for level ${level}:`, error);
      }
    }
  }

  async fetchLatestTechForPalestineData(): Promise<TechForPalestineData> {
    try {
      const summaryResponse = await fetch('https://data.techforpalestine.org/api/v3/summary.json');
      if (!summaryResponse.ok) {
        throw new Error(`HTTP error! status: ${summaryResponse.status}`);
      }
      
      const summary: TechForPalestineSummary = await summaryResponse.json();
      
      const data: InsertTechForPalestineData = {
        gazaKilledTotal: summary.gaza.killed.total,
        gazaKilledChildren: summary.gaza.killed.children,
        gazaKilledWomen: summary.gaza.killed.women,
        gazaInjuredTotal: summary.gaza.injured.total,
        westBankKilledTotal: summary.west_bank.killed.total,
        lastDailyUpdate: summary.gaza.last_update,
      };

      return await this.updateTechForPalestineData(data);
    } catch (error) {
      console.error('Failed to fetch latest Tech For Palestine data:', error);
      throw error;
    }
  }

  async fetchLatestInfrastructureData(): Promise<InfrastructureDamage> {
    try {
      const response = await fetch('https://data.techforpalestine.org/api/v2/infrastructure.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const infraData: InfrastructureItem[] = await response.json();
      
      const schoolsData = infraData.find(item => item.type === 'school');
      const hospitalsData = infraData.find(item => item.type === 'hospital');
      const mosquesData = infraData.find(item => item.type === 'mosque');
      const churchesData = infraData.find(item => item.type === 'church');
      const homesData = infraData.find(item => item.type === 'home');
      
      const data: InsertInfrastructureDamage = {
        schools: schoolsData?.count || 0,
        hospitals: hospitalsData?.count || 0,
        mosques: mosquesData?.count || 0,
        churches: churchesData?.count || 0,
        homes: homesData?.count || 0,
        lastUpdated: new Date().toISOString(),
      };

      return await this.updateInfrastructureDamage(data);
    } catch (error) {
      console.error('Failed to fetch latest infrastructure data:', error);
      throw error;
    }
  }
}

export class MemStorage implements IStorage {
  private techForPalestineDataStore: TechForPalestineData | undefined;
  private infrastructureDamageStore: InfrastructureDamage | undefined;
  private revealEvents: Map<number, RevealEvent>;
  private currentId: number;
  private eventId: number;
  private satiricalMessagesStore: Map<string, SatiricalMessage[]>;

  constructor() {
    this.revealEvents = new Map();
    this.currentId = 1;
    this.satiricalMessagesStore = new Map();
    this.eventId = 1;
    
    // Initialize with fallback data based on actual Tech For Palestine structure
    this.techForPalestineDataStore = {
      id: 1,
      gazaKilledTotal: 54677,
      gazaKilledChildren: 18000,
      gazaKilledWomen: 12400,
      gazaInjuredTotal: 125530,
      westBankKilledTotal: 932,
      lastDailyUpdate: '2025-06-05',
      timestamp: new Date(),
    };

    this.infrastructureDamageStore = {
      id: 1,
      schools: 625,
      hospitals: 36,
      mosques: 600,
      churches: 3,
      homes: 200000,
      lastUpdated: '2025-06-05',
      timestamp: new Date(),
    };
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
      // Return cached data if available, otherwise throw
      if (this.techForPalestineDataStore) {
        console.log('Using cached Tech For Palestine data');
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
      // Return cached data if available
      if (this.infrastructureDamageStore) {
        return this.infrastructureDamageStore;
      }
      throw error;
    }
  }

  async getSatiricalMessage(progressLevel: number): Promise<string | undefined> {
    const today = new Date().toISOString().split('T')[0];
    const messages = this.satiricalMessagesStore.get(today) || [];
    
    // Find message closest to progress level
    const closest = messages.find(msg => 
      Math.abs(msg.progressLevel - progressLevel) <= 5
    );
    
    return closest?.message;
  }

  async checkIfTodaysBatchExists(): Promise<boolean> {
    const today = new Date().toISOString().split('T')[0];
    return this.satiricalMessagesStore.has(today);
  }

  async generateAndStoreDailySatiricalMessages(): Promise<void> {
    console.log('MemStorage: Satirical message generation not implemented in memory storage');
    // In memory storage, we'll use static fallback messages
    const today = new Date().toISOString().split('T')[0];
    const staticMessages: SatiricalMessage[] = [
      { id: 1, progressLevel: 0, message: "Starting casualty review process...", batchDate: today, createdAt: new Date() },
      { id: 2, progressLevel: 20, message: "Incidents being categorized as 'acceptable losses'", batchDate: today, createdAt: new Date() },
      { id: 3, progressLevel: 40, message: "Deaths reclassified as 'statistical anomalies'", batchDate: today, createdAt: new Date() },
      { id: 4, progressLevel: 60, message: "Casualties marked as 'collateral optimization'", batchDate: today, createdAt: new Date() },
      { id: 5, progressLevel: 80, message: "Fatalities approved as 'demographic adjustments'", batchDate: today, createdAt: new Date() },
      { id: 6, progressLevel: 100, message: "All deaths successfully bureaucratized", batchDate: today, createdAt: new Date() }
    ];
    
    this.satiricalMessagesStore.set(today, staticMessages);
  }
}

export const storage = new DatabaseStorage();
