import { casualtyData, gameInteractions, type CasualtyData, type InsertCasualtyData, type GameInteraction, type InsertGameInteraction } from "@shared/schema";

export interface IStorage {
  getCasualtyData(): Promise<CasualtyData | undefined>;
  updateCasualtyData(data: InsertCasualtyData): Promise<CasualtyData>;
  logGameInteraction(interaction: InsertGameInteraction): Promise<GameInteraction>;
  getGameInteractionCount(): Promise<number>;
}

export class MemStorage implements IStorage {
  private casualtyDataStore: CasualtyData | undefined;
  private gameInteractions: Map<number, GameInteraction>;
  private currentId: number;
  private interactionId: number;

  constructor() {
    this.gameInteractions = new Map();
    this.currentId = 1;
    this.interactionId = 1;
    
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

  async logGameInteraction(interaction: InsertGameInteraction): Promise<GameInteraction> {
    const id = this.interactionId++;
    const gameInteraction: GameInteraction = {
      ...interaction,
      id,
      timestamp: new Date(),
    };
    this.gameInteractions.set(id, gameInteraction);
    return gameInteraction;
  }

  async getGameInteractionCount(): Promise<number> {
    return this.gameInteractions.size;
  }
}

export const storage = new MemStorage();
