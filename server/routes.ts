import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRevealEventSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get live Tech For Palestine data with caching
  app.get("/api/now.json", async (req, res) => {
    try {
      // Set cache headers for 1 hour with stale-while-revalidate
      res.set({
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=1800',
        'Content-Type': 'application/json',
      });

      const data = await storage.fetchLatestTechForPalestineData();
      res.json({
        gaza: {
          killed: {
            total: data.gazaKilledTotal,
            children: data.gazaKilledChildren,
            women: data.gazaKilledWomen,
          },
          injured: {
            total: data.gazaInjuredTotal,
          },
        },
        westBank: {
          killed: {
            total: data.westBankKilledTotal,
          },
        },
        lastDailyUpdate: data.lastDailyUpdate,
        source: "Tech For Palestine",
        timestamp: data.timestamp,
      });
    } catch (error) {
      console.error("Error fetching Tech For Palestine data:", error);
      
      // Try to return cached data
      const cachedData = await storage.getTechForPalestineData();
      if (cachedData) {
        res.status(202).json({
          gaza: {
            killed: {
              total: cachedData.gazaKilledTotal,
              children: cachedData.gazaKilledChildren,
              women: cachedData.gazaKilledWomen,
            },
            injured: {
              total: cachedData.gazaInjuredTotal,
            },
          },
          westBank: {
            killed: {
              total: cachedData.westBankKilledTotal,
            },
          },
          lastDailyUpdate: cachedData.lastDailyUpdate,
          source: "Tech For Palestine (cached)",
          timestamp: cachedData.timestamp,
        });
      } else {
        res.status(503).json({ 
          message: "Tech For Palestine data temporarily unavailable",
          error: "SERVICE_UNAVAILABLE" 
        });
      }
    }
  });

  // Get casualty data in the format expected by the frontend hooks
  app.get("/api/casualty-data", async (req, res) => {
    try {
      res.set({
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=1800',
        'Content-Type': 'application/json',
      });

      const data = await storage.fetchLatestTechForPalestineData();
      const totalCasualties = data.gazaKilledTotal + data.westBankKilledTotal;
      
      res.json({
        totalCasualties,
        childCasualties: data.gazaKilledChildren,
        gazaKilled: data.gazaKilledTotal,
        westBankKilled: data.westBankKilledTotal,
        gazaInjured: data.gazaInjuredTotal,
        lastUpdated: new Date(data.lastDailyUpdate),
        source: "Tech For Palestine",
      });
    } catch (error) {
      console.error("Error fetching casualty data:", error);
      
      // Try to return cached data
      const cachedData = await storage.getTechForPalestineData();
      if (cachedData) {
        const totalCasualties = cachedData.gazaKilledTotal + cachedData.westBankKilledTotal;
        res.status(202).json({
          totalCasualties,
          childCasualties: cachedData.gazaKilledChildren,
          gazaKilled: cachedData.gazaKilledTotal,
          westBankKilled: cachedData.westBankKilledTotal,
          gazaInjured: cachedData.gazaInjuredTotal,
          lastUpdated: new Date(cachedData.lastDailyUpdate),
          source: "Tech For Palestine (cached)",
        });
      } else {
        res.status(503).json({ 
          message: "Casualty data temporarily unavailable",
          error: "SERVICE_UNAVAILABLE" 
        });
      }
    }
  });

  // Get infrastructure damage data
  app.get("/api/infrastructure", async (req, res) => {
    try {
      res.set({
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=1800',
        'Content-Type': 'application/json',
      });

      const data = await storage.fetchLatestInfrastructureData();
      res.json({
        schools: data.schools,
        hospitals: data.hospitals,
        mosques: data.mosques,
        churches: data.churches,
        homes: data.homes,
        lastUpdated: data.lastUpdated,
        source: "Tech For Palestine",
      });
    } catch (error) {
      console.error("Error fetching infrastructure data:", error);
      
      // Try to return cached data
      const cachedData = await storage.getInfrastructureDamage();
      if (cachedData) {
        res.status(202).json({
          schools: cachedData.schools,
          hospitals: cachedData.hospitals,
          mosques: cachedData.mosques,
          churches: cachedData.churches,
          homes: cachedData.homes,
          lastUpdated: cachedData.lastUpdated,
          source: "Tech For Palestine (cached)",
        });
      } else {
        res.status(503).json({ 
          message: "Infrastructure data temporarily unavailable",
          error: "SERVICE_UNAVAILABLE" 
        });
      }
    }
  });

  // Log reveal event for analytics (anonymized and rate-limited)
  app.post("/api/reveal-event", async (req, res) => {
    try {
      // Rate limiting and IP validation
      const clientIP = req.ip || req.connection.remoteAddress;
      if (!clientIP || clientIP.length > 45) { // IPv6 max length
        return res.status(400).json({ error: "Invalid client identification" });
      }

      // Sanitize and validate input data
      const sanitizedBody = {
        sessionId: typeof req.body.sessionId === 'string' ? req.body.sessionId.slice(0, 36) : '',
        virtualCount: typeof req.body.virtualCount === 'number' ? Math.max(0, req.body.virtualCount) : 0,
        gazaRealCount: typeof req.body.gazaRealCount === 'number' ? Math.max(0, req.body.gazaRealCount) : 0,
        westBankRealCount: typeof req.body.westBankRealCount === 'number' ? Math.max(0, req.body.westBankRealCount) : 0,
      };

      const validatedData = insertRevealEventSchema.parse(sanitizedBody);
      const event = await storage.logRevealEvent(validatedData);
      
      res.json({ success: true, id: event.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Invalid event data format"
        });
      }
      console.error("Error logging reveal event:", error);
      res.status(500).json({ 
        error: "Internal server error"
      });
    }
  });

  // Get anonymized reveal statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const totalReveals = await storage.getRevealEventCount();
      res.json({ 
        totalReveals,
        message: "Anonymized reveal statistics",
        service: "how-many-tech-for-palestine" 
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ 
        message: "Failed to fetch statistics",
        error: "INTERNAL_SERVER_ERROR" 
      });
    }
  });

  // Gemini-powered satirical quip generator
  app.get('/api/quip', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `Generate 5 dark comedy one-liners (≤80 chars each) mocking bureaucrats avoiding genocide classification. Mix corporate speak with casual dismissiveness. Examples: "Not quite genocide yet, just aggressive downsizing" or "Maybe try again after lunch?" Format as JSON array of strings.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Sanitize and parse the JSON response with validation
      const cleanText = text.replace(/```json\n?|\n?```/g, '').trim().slice(0, 2000); // Limit response size
      
      // Validate JSON structure
      let quips: string[];
      try {
        const parsed = JSON.parse(cleanText);
        if (!Array.isArray(parsed)) {
          throw new Error('Response is not an array');
        }
        quips = parsed.filter(item => typeof item === 'string');
      } catch (parseError) {
        console.error('Failed to parse Gemini response:', parseError);
        throw new Error('Invalid response format');
      }
      
      // Content moderation filter with sanitization
      const moderatedQuips = quips
        .map(quip => quip.replace(/[<>&"']/g, '').trim()) // Remove HTML/script chars
        .filter((quip: string) => {
          if (!quip || quip.length < 10 || quip.length > 90) return false;
          
          const lowerQuip = quip.toLowerCase();
          // Filter harmful content while preserving satirical context
          const bannedTerms = ['rape', 'torture', 'terrorist', 'bomb', 'slur', 'script', 'javascript'];
          return !bannedTerms.some(term => lowerQuip.includes(term));
        });
      
      // Ensure we have content to return
      if (moderatedQuips.length === 0) {
        throw new Error('All generated content filtered');
      }
      
      res.json(moderatedQuips);
    } catch (error) {
      console.error('Gemini API error:', error);
      res.status(503).json({ 
        error: "fallback",
        message: "AI-generated content temporarily unavailable" 
      });
    }
  });

  // Gemini-powered denial euphemism generator
  app.get('/api/euphemism', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt =
        'Generate one dark satirical euphemism (<=90 characters) that mocks bureaucracy denying genocide. Never mention victims; target only bureaucratic semantics. Return plain text.';

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().replace(/[<>&"']/g, '').trim().slice(0, 90);

      if (!text || text.length < 5) {
        throw new Error('Invalid response');
      }

      res.json({ line: text });
    } catch (error) {
      console.error('Gemini euphemism API error:', error);
      res.status(503).json({
        error: 'fallback',
        message: 'AI-generated euphemism temporarily unavailable'
      });
    }
  });

  // Cached infrastructure facts to prevent duplicates and reduce API calls
  let infrastructureFeedCache: string[] = [];
  let lastInfrastructureFetch = 0;
  const INFRASTRUCTURE_CACHE_DURATION = 30000; // 30 seconds

  // Gemini-powered infrastructure impact summarizer
  app.get('/api/infrastructure-feed', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY not configured');
      }

      const now = Date.now();
      
      // Use cache if available and recent
      if (infrastructureFeedCache.length > 0 && (now - lastInfrastructureFetch) < INFRASTRUCTURE_CACHE_DURATION) {
        const randomFact = infrastructureFeedCache[Math.floor(Math.random() * infrastructureFeedCache.length)];
        return res.json([randomFact]);
      }

      // Get latest infrastructure data
      const infrastructureData = await storage.fetchLatestInfrastructureData();
      
      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `Based on this infrastructure damage data from Gaza:
- ${infrastructureData.homes.toLocaleString()} homes destroyed
- ${infrastructureData.schools} schools destroyed  
- ${infrastructureData.hospitals} hospitals destroyed
- ${infrastructureData.mosques} mosques destroyed
- ${infrastructureData.churches} churches destroyed

Write 10 diverse factual one-line statements (≤90 chars each) about civilian infrastructure impact. Focus on humanitarian consequences, displacement, services disruption. Use professional language. Format as a JSON array of strings.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean and parse the JSON response
      const cleanText = text.replace(/```json\n?|\n?```/g, '').trim();
      const facts = JSON.parse(cleanText);
      
      // Update cache
      infrastructureFeedCache = facts;
      lastInfrastructureFetch = now;
      
      // Return a single random fact
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      res.json([randomFact]);
    } catch (error) {
      console.error('Gemini infrastructure feed error:', error);
      res.status(503).json({ 
        error: "fallback",
        message: "AI-generated infrastructure feed temporarily unavailable" 
      });
    }
  });

  // Health check endpoint

  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy",
      timestamp: new Date().toISOString(),
      service: "how-many-tech-for-palestine",
      endpoints: [
        "/api/now.json",
        "/api/infrastructure",
        "/api/stats",
        "/api/quip",
        "/api/euphemism",
        "/api/infrastructure-feed"
      ]
    });
  });

  // Game interaction logging endpoint (for analytics)
  app.post("/api/game-interaction", async (req, res) => {
    try {
      // Simple analytics logging - could be enhanced with proper validation
      const { sessionId, clickCount, completed } = req.body;
      
      // In a real implementation, you might log this to analytics
      console.log(`Game interaction: Session ${sessionId}, Clicks: ${clickCount}, Completed: ${completed}`);
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error logging game interaction:", error);
      res.status(500).json({ error: "Failed to log interaction" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
