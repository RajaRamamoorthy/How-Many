import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Tech For Palestine data structure
export const techForPalestineData = pgTable("tech_for_palestine_data", {
  id: serial("id").primaryKey(),
  gazaKilledTotal: integer("gaza_killed_total").notNull(),
  gazaKilledChildren: integer("gaza_killed_children").notNull(),
  gazaKilledWomen: integer("gaza_killed_women").notNull(),
  gazaInjuredTotal: integer("gaza_injured_total").notNull(),
  westBankKilledTotal: integer("west_bank_killed_total").notNull(),
  lastDailyUpdate: text("last_daily_update").notNull(), // ISO date string
  timestamp: timestamp("timestamp").defaultNow(),
});

export const infrastructureDamage = pgTable("infrastructure_damage", {
  id: serial("id").primaryKey(),
  schools: integer("schools").notNull(),
  hospitals: integer("hospitals").notNull(),
  mosques: integer("mosques").notNull(),
  churches: integer("churches").notNull(),
  homes: integer("homes").notNull(),
  lastUpdated: text("last_updated").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const revealEvents = pgTable("reveal_events", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  virtualCount: integer("virtual_count").notNull(),
  gazaRealCount: integer("gaza_real_count").notNull(),
  westBankRealCount: integer("west_bank_real_count").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertTechForPalestineDataSchema = createInsertSchema(techForPalestineData).omit({
  id: true,
  timestamp: true,
});

export const insertInfrastructureDamageSchema = createInsertSchema(infrastructureDamage).omit({
  id: true,
  timestamp: true,
});

export const insertRevealEventSchema = createInsertSchema(revealEvents).omit({
  id: true,
  timestamp: true,
});

export type TechForPalestineData = typeof techForPalestineData.$inferSelect;
export type InsertTechForPalestineData = z.infer<typeof insertTechForPalestineDataSchema>;
export type InfrastructureDamage = typeof infrastructureDamage.$inferSelect;
export type InsertInfrastructureDamage = z.infer<typeof insertInfrastructureDamageSchema>;
export type RevealEvent = typeof revealEvents.$inferSelect;
export type InsertRevealEvent = z.infer<typeof insertRevealEventSchema>;

// Frontend casualty data interface
export interface CasualtyData {
  totalCasualties: number;
  childCasualties: number;
  gazaKilled: number;
  westBankKilled: number;
  gazaInjured: number;
  lastUpdated: Date;
  source: string;
}
