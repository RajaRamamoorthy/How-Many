import { pgTable, text, serial, integer, timestamp, boolean, date } from "drizzle-orm/pg-core";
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

export const satiricalMessages = pgTable("satirical_messages", {
  id: serial("id").primaryKey(),
  progressLevel: integer("progress_level").notNull(), // 0-100
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  batchDate: date("batch_date").notNull(), // Date when batch was generated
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

export const insertSatiricalMessageSchema = createInsertSchema(satiricalMessages).omit({
  id: true,
  createdAt: true,
});

export type TechForPalestineData = typeof techForPalestineData.$inferSelect;
export type InsertTechForPalestineData = z.infer<typeof insertTechForPalestineDataSchema>;
export type InfrastructureDamage = typeof infrastructureDamage.$inferSelect;
export type InsertInfrastructureDamage = z.infer<typeof insertInfrastructureDamageSchema>;
export type RevealEvent = typeof revealEvents.$inferSelect;
export type InsertRevealEvent = z.infer<typeof insertRevealEventSchema>;
export type SatiricalMessage = typeof satiricalMessages.$inferSelect;
export type InsertSatiricalMessage = z.infer<typeof insertSatiricalMessageSchema>;

// Frontend interface for casualty data
export interface CasualtyData {
  gaza: {
    killed: {
      total: number;
      children: number;
      women: number;
    };
    injured: {
      total: number;
    };
  };
  westBank: {
    killed: {
      total: number;
    };
  };
  totalCasualties: number;
  childCasualties: number;
  lastUpdated: Date;
  source: string;
}
