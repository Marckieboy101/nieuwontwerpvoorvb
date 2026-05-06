import { GoogleGenAI } from "@google/genai";
import { UserPreferences, Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getRecommendations(prefs: UserPreferences): Promise<Recommendation[]> {
  const prompt = `
    You are an AI curation expert for the cultural center "VanBeresteyn".
    Based on the following user preferences, suggest 3 personalized cultural experiences (movies, events, or workshops).
    
    User Preferences:
    - Favorite Genre: ${prefs.selectedGenre}
    - Responses (0=No, 1=Yes):
      ${Object.entries(prefs.responses).map(([key, val]) => `- ${key}: ${val}`).join('\n')}
      
    Provide the recommendations in a JSON format:
    Array of { "title": string, "type": "Movie" | "Event" | "Workshop", "description": string }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as Recommendation[];
  } catch (error) {
    console.error("Gemini Error:", error);
    return [{
      title: "The VanBeresteyn Connection",
      type: "Event",
      description: "A special gathering to explore cultural depths when the AI is recharging."
    }];
  }
}
