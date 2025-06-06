import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const casualtyData = pgTable("casualty_data", {
  id: serial("id").primaryKey(),
  totalCasualties: integer("total_casualties").notNull(),
  childCasualties: integer("child_casualties").notNull(),
  source: text("source").notNull(),
  lastUpdated: timestamp("last_updated").notNull(),
  isActive: boolean("is_active").default(true),
});

export const gameInteractions = pgTable("game_interactions", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  clickCount: integer("click_count").notNull(),
  completed: boolean("completed").default(false),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertCasualtyDataSchema = createInsertSchema(casualtyData).omit({
  id: true,
  lastUpdated: true,
  isActive: true,
});

export const insertGameInteractionSchema = createInsertSchema(gameInteractions).omit({
  id: true,
  timestamp: true,
});

export type CasualtyData = typeof casualtyData.$inferSelect;
export type InsertCasualtyData = z.infer<typeof insertCasualtyDataSchema>;
export type GameInteraction = typeof gameInteractions.$inferSelect;
export type InsertGameInteraction = z.infer<typeof insertGameInteractionSchema>;
