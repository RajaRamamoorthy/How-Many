import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGameInteractionSchema } from "@shared/schema";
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

  // Log game interaction for analytics (anonymized)
  app.post("/api/game-interaction", async (req, res) => {
    try {
      const validatedData = insertGameInteractionSchema.parse(req.body);
      const interaction = await storage.logGameInteraction(validatedData);
      res.json({ success: true, id: interaction.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid interaction data",
          errors: error.errors 
        });
      }
      console.error("Error logging game interaction:", error);
      res.status(500).json({ 
        message: "Failed to log interaction",
        error: "INTERNAL_SERVER_ERROR" 
      });
    }
  });

  // Get anonymized interaction statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const totalInteractions = await storage.getGameInteractionCount();
      res.json({ 
        totalInteractions,
        message: "Anonymized interaction statistics" 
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
      service: "how-many-game" 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
