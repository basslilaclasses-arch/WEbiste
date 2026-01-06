import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key is available to avoid runtime crashes on init
// We will check for the key inside the functions.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateProductInsight = async (productName: string, productDesc: string): Promise<string> => {
  if (!ai) {
    console.warn("API Key missing for Gemini.");
    return "AI insights are unavailable (Missing API Key).";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `You are a futuristic tech shop assistant. Write a short, exciting, one-sentence "selling point" or "insight" for a digital product called "${productName}" with description: "${productDesc}". Keep it punchy, modern, and under 25 words.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Explore the future with this product.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Experience digital excellence.";
  }
};
