import Anthropic from "@anthropic-ai/sdk";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.use(cors());
app.use(express.json());

// Serve React frontend in production
app.use(express.static(path.join(__dirname, "client", "dist")));

app.post("/api/chat", async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const messages = [
      ...history,
      { role: "user", content: message.trim() },
    ];

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 8096,
      system:
        "You are a helpful, friendly, and knowledgeable AI assistant. Provide clear, accurate, and concise responses.",
      messages,
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const reply = textBlock ? textBlock.text : "";

    res.json({ reply });
  } catch (error) {
    console.error("Anthropic API error:", error);

    if (error instanceof Anthropic.AuthenticationError) {
      return res
        .status(401)
        .json({ error: "Invalid API key. Check your ANTHROPIC_API_KEY." });
    }
    if (error instanceof Anthropic.RateLimitError) {
      return res
        .status(429)
        .json({ error: "Rate limit reached. Please wait and try again." });
    }

    res.status(500).json({ error: "Failed to get response from AI." });
  }
});

// Fallback to React app for all other routes (production)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
