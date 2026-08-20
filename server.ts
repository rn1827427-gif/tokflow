import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. Recommend AI Feed Ranker
// Re-ranks the provided videos based on user interest weight matrix.
// This executes the core math logic that mimics recommend.py on the backend!
app.post("/api/recommend", (req, res) => {
  try {
    const { weights, videos } = req.body;

    if (!weights || !videos) {
      return res.status(400).json({ error: "Missing weights or videos data." });
    }

    // Default weight defaults just in case
    const userWeights = {
      Tech: Number(weights.Tech ?? 25),
      Dance: Number(weights.Dance ?? 25),
      Food: Number(weights.Food ?? 25),
      Travel: Number(weights.Travel ?? 25)
    };

    // Calculate ranking scores
    // Each video has a category. We calculate dot product of category matches
    const ranked = videos.map((video: any) => {
      const category: 'Tech' | 'Dance' | 'Food' | 'Travel' = video.category;
      
      // Let's calculate a fine-grain score:
      // - base score from the matching category weight
      // - slight boost if video has higher engagement (likes / 1000)
      const baseScore = userWeights[category] || 0;
      const engagementBoost = Math.log10(video.likes + 1) * 2;
      const totalScore = Math.min(100, Math.round(baseScore + engagementBoost));

      return {
        ...video,
        recommendationScore: totalScore,
        aiExplanation: `Matches your high interest in ${category} (${baseScore}%) with solid local audience resonance.`
      };
    });

    // Sort descending by recommendationScore
    ranked.sort((a: any, b: any) => b.recommendationScore - a.recommendationScore);

    res.json({
      success: true,
      rankedVideos: ranked,
      modelExplanation: "Vector-dot dot matching calculated locally dynamically based on primary category indexing."
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. AI Creator Copilot (Gemini API Call)
// Generates creative copywriting, hashtags, music suggestion & recommendations
app.post("/api/generate-copilot", async (req, res) => {
  const { title, category, mockTranscript } = req.body;
  try {
    if (!title || !category) {
      return res.status(400).json({ error: "Missing title or category." });
    }

    let ai;
    try {
      ai = getGeminiClient();
    } catch (keyErr: any) {
      // Return a refined fallback so the application keeps working beautifully even if the key isn't filled by default yet.
      return res.json({
        success: false,
        fallback: true,
        caption: `🚀 ${title} | Custom auto-generated hook for #TikTok #Viral`,
        hashtags: [`#${category.toLowerCase()}`, `#viral`, `#trending`, `#creators`],
        musicSuggestion: "Upbeat Lo-Fi House Beats",
        recommendationTip: "To unleash automated deep Gemini analyses, please make sure your GEMINI_API_KEY is configured in your Settings > Secrets panel."
      });
    }

    const prompt = `You are a viral TikTok Growth specialist and creative content director backend.
    
    We have a new short video creator submission:
    - Title: "${title}"
    - Primary Category: "${category}"
    - Optional Video context transcript: "${mockTranscript || "None provided"}"
    
    Please analyze this video metadata and generate a JSON object with the following properties:
    1. caption: A highly catchy, click-worthy, viral TikTok hook description under 150 characters. Must use capital letters selectively to drive curiosity.
    2. hashtags: A list of 4 highly relevant, trending hashtags (without # sign, just plain words).
    3. musicSuggestion: The absolute best style or specific genre of backing audio (e.g. "Warm Phonk Bassline", "80s Dream Synthwave").
    4. recommendationTip: A short 1-sentence tip explaining why this category will gain traction with users interested in "${category}".
    
    Ensure your output is strictly valid JSON format. Do not prepend markdown formatting. Format as:
    {
      "caption": "your viral caption",
      "hashtags": ["tag1", "tag2", "tag3", "tag4"],
      "musicSuggestion": "music style description",
      "recommendationTip": "indexing growth explanation"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const resultText = response.text || "{}";
    const cleanedJson = JSON.parse(resultText.trim());

    res.json({
      success: true,
      fallback: false,
      ...cleanedJson
    });
  } catch (err: any) {
    console.error("Gemini Copilot Error:", err);
    res.json({
      success: false,
      error: err.message,
      fallback: true,
      caption: `🔥 Quick viral hook: ${title}! Let us know if you enjoy this view in comments!`,
      hashtags: [`#${category.toLowerCase()}`, `#creators`, `#trending`],
      musicSuggestion: "Relaxing Acoustic Melodies",
      recommendationTip: "Indexing automatically categorizes this post into community recommendations!"
    });
  }
});

// ----------------------------------------------------
// VITE OR STATIC SERVING MIDDLEWARE
// ----------------------------------------------------
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[TikTok Backend] Full-stack engine online on http://localhost:${PORT}`);
  });
}

initializeServer();
