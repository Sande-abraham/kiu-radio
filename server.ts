import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Router
  const apiRouter = express.Router();

  apiRouter.get("/health", (req, res) => {
    res.json({ status: "ok", message: "KIU Campus Portal API is running" });
  });

  // Mock Student Records API
  apiRouter.get("/student/records", (req, res) => {
    res.json({
      gpa: 3.8,
      credits: 120,
      semester: "Spring 2026",
      courses: [
        { id: "CS101", name: "Introduction to Computer Science", grade: "A" },
        { id: "MA201", name: "Calculus II", grade: "B+" },
        { id: "ENG102", name: "Academic Writing", grade: "A-" },
      ]
    });
  });

  // Radio Status API
  apiRouter.get("/radio/status", (req, res) => {
    console.log(`[${new Date().toISOString()}] GET /api/radio/status`);
    res.json({
      isLive: true,
      listeners: 1234,
      currentShow: "Morning Campus Vibes",
      dj: "DJ Sparkle",
      nextShow: "Academic Hour",
      startTime: new Date().toISOString(),
    });
  });

  // KIU AI Endpoint
  apiRouter.post("/ai/chat", async (req, res) => {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not configured on the server.");
      }

      const ai = new GoogleGenAI({ apiKey });
      const result = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: message,
        config: {
          systemInstruction: `You are KIU AI, the official intelligent assistant for Kampala International University (KIU). 
          Your goals are:
          1. Help students with academic queries (course info, study tips, KIU portal navigation).
          2. Provide information about KIU campus life, clubs, and events.
          3. Assist KIU Radio DJs with show scripts, music trivia, and news summaries.
          4. Maintain a professional, encouraging, and helpful tone.
          5. If you don't know something specific about KIU's internal current state, advise the student to check the official KIU portal or visit the administration.
          6. Use Markdown for formatting (bold, lists, etc.) to make responses readable.`
        }
      });

      const text = result.text || "I'm sorry, I couldn't generate a response.";
      res.json({ text });
    } catch (error: any) {
      console.error("AI Error:", error);
      res.status(500).json({ 
        error: "AI service error", 
        message: error.message || "Failed to generate response" 
      });
    }
  });

  app.use("/api", apiRouter);

  // Catch-all for /api routes that don't exist - return JSON instead of HTML
  app.use("/api", (req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  // Global Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled Server Error:', err);
    if (req.path.startsWith('/api')) {
      res.status(500).json({ error: "Internal Server Error", message: err.message });
    } else {
      next(err);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
