// server.cjs
const express = require("express");
const path = require("path");
require("dotenv").config(); // Load API key from .env
const { Configuration, OpenAIApi } = require("openai");

const app = express();
const PORT = process.env.PORT || 4000; // Render assigns dynamic port

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// OpenAI setup
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY
});
const openai = new OpenAIApi(configuration);

// API route for chat
app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    const response = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: userMessage }],
    });
    res.json({ reply: response.data.choices[0].message.content });
  } catch (err) {
    console.error("OpenAI API error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Super AI running → http://localhost:${PORT}`);
});
