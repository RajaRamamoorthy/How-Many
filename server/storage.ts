import { casualtyData, revealEvents, type CasualtyData, type InsertCasualtyData, type RevealEvent, type InsertRevealEvent } from "@shared/schema";

export interface IStorage {
  getCasualtyData(): Promise<CasualtyData | undefined>;
  updateCasualtyData(data: InsertCasualtyData): Promise<CasualtyData>;
  logRevealEvent(event: InsertRevealEvent): Promise<RevealEvent>;
  getRevealEventCount(): Promise<number>;
}

export class MemStorage implements IStorage {
  private casualtyDataStore: CasualtyData | undefined;
  private revealEvents: Map<number, RevealEvent>;
  private currentId: number;
  private eventId: number;

  constructor() {
    this.revealEvents = new Map();
    this.currentId = 1;
    this.eventId = 1;
    
    // Initialize with current Gaza casualty data as of June 4, 2025
    this.casualtyDataStore = {
      id: 1,
      totalCasualties: 54607,
      childCasualties: 15613,
      source: "UN OCHA Gaza Reported Impact Snapshot",
      lastUpdated: new Date('2025-06-04T12:00:00Z'),
      isActive: true,
    };
  }

  async getCasualtyData(): Promise<CasualtyData | undefined> {
    return this.casualtyDataStore;
  }

  async updateCasualtyData(data: InsertCasualtyData): Promise<CasualtyData> {
    this.casualtyDataStore = {
      id: this.currentId++,
      ...data,
      lastUpdated: new Date(),
      isActive: true,
    };
    return this.casualtyDataStore;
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
}

export const storage = new MemStorage();
