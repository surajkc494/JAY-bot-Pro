import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function askGemini(prompt) {
  if (!prompt || !prompt.trim()) {
    return "";
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  if (!response || typeof response.text !== "string") {
    throw new Error("Unexpected Gemini response");
  }

  return response.text.trim();
}
