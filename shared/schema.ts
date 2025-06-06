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

export const revealEvents = pgTable("reveal_events", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  virtualCount: integer("virtual_count").notNull(),
  realCount: integer("real_count").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertCasualtyDataSchema = createInsertSchema(casualtyData).omit({
  id: true,
  lastUpdated: true,
  isActive: true,
});

export const insertRevealEventSchema = createInsertSchema(revealEvents).omit({
  id: true,
  timestamp: true,
});

export type CasualtyData = typeof casualtyData.$inferSelect;
export type InsertCasualtyData = z.infer<typeof insertCasualtyDataSchema>;
export type RevealEvent = typeof revealEvents.$inferSelect;
export type InsertRevealEvent = z.infer<typeof insertRevealEventSchema>;
