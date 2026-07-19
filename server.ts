import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Room 8: Create Your Memory
  app.post("/api/memory", async (req, res) => {
    try {
      const { words } = req.body;
      if (!words) {
        return res.status(400).json({ error: "Words are required" });
      }

      const prompt = `Based on these memory words: "${words}", imagine a unique, poetic ice cream flavour. 
      Return a JSON object with:
      - name: A creative, emotional flavour name (e.g. "Rainy Sunday Morning", "First Kiss on a Bench")
      - description: A short, poetic description (max 2 sentences)
      - ingredients: A list of 3-4 abstract or real ingredients that capture the mood.
      - color: A hex color code that represents this flavour.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const result = JSON.parse(response.text || "{}");
      res.json(result);
    } catch (error) {
      console.error("Memory generation error:", error);
      res.status(500).json({ error: "Failed to generate memory flavour" });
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

startServer();
