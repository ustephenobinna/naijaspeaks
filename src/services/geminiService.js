import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

export function getApiKey() {
  return API_KEY;
}

export async function translateText(text, targetLanguage, sourceLanguage = "English") {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API Key is missing. Please provide a Google Gemini API Key in your .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  // Using gemini-2.5-flash as it's verified and fast
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `You are NaijaSpeaks AI, a helpful linguistic translator specializing in Nigerian languages: Yoruba, Igbo, Hausa, and Nigerian Pidgin.
  
Translate the following text.
Source Language: ${sourceLanguage}
Target Language: ${targetLanguage}
Text to Translate: "${text}"

Provide the translation, a phonetic pronunciation guide for English speakers, and brief local cultural or context notes if applicable (e.g. formal vs informal usage, or cultural nuances of the words).

Return ONLY a valid JSON object in the following format:
{
  "translation": "translated text here",
  "pronunciation": "pronunciation helper here",
  "context": "optional context or usage note here"
}`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Clean up potential markdown formatting in response
    const cleanText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw new Error(error.message || "Failed to fetch translation from Gemini.", { cause: error });
  }
}
