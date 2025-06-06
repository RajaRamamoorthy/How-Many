import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRevealEventSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current casualty data
  app.get("/api/casualty-data", async (req, res) => {
    try {
      const data = await storage.getCasualtyData();
      if (!data) {
        return res.status(404).json({ 
          message: "No casualty data available",
          error: "DATA_NOT_FOUND" 
        });
      }
      res.json(data);
    } catch (error) {
      console.error("Error fetching casualty data:", error);
      res.status(500).json({ 
        message: "Failed to fetch casualty data",
        error: "INTERNAL_SERVER_ERROR" 
      });
    }
  });

  // Log reveal event for analytics (anonymized)
  app.post("/api/reveal-event", async (req, res) => {
    try {
      const validatedData = insertRevealEventSchema.parse(req.body);
      const event = await storage.logRevealEvent(validatedData);
      res.json({ success: true, id: event.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid reveal event data",
          errors: error.errors 
        });
      }
      console.error("Error logging reveal event:", error);
      res.status(500).json({ 
        message: "Failed to log reveal event",
        error: "INTERNAL_SERVER_ERROR" 
      });
    }
  });

  // Get anonymized reveal statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const totalReveals = await storage.getRevealEventCount();
      res.json({ 
        totalReveals,
        message: "Anonymized reveal statistics" 
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ 
        message: "Failed to fetch statistics",
        error: "INTERNAL_SERVER_ERROR" 
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy",
      timestamp: new Date().toISOString(),
      service: "genocide-gauge" 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
