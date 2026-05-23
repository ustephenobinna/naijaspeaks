import { GoogleGenerativeAI } from "@google/generative-ai";

const DEFAULT_API_KEY = "AIzaSyDpBOMBG1Llf1k0A6XcWC0QucaZjOjXGnk";

export function getApiKey() {
  return localStorage.getItem("naijaspeak_gemini_api_key") || DEFAULT_API_KEY;
}

export function saveApiKey(key) {
  if (key) {
    localStorage.setItem("naijaspeak_gemini_api_key", key);
  } else {
    localStorage.removeItem("naijaspeak_gemini_api_key");
  }
}

export async function translateText(text, targetLanguage, sourceLanguage = "English") {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API Key is missing. Please provide a Google Gemini API Key.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  // Using gemini-2.5-flash as it's the latest and extremely fast
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `You are NaijaSpeak AI, a helpful linguistic translator specializing in Nigerian languages: Yoruba, Igbo, Hausa, and Nigerian Pidgin.
  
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
    throw new Error(error.message || "Failed to fetch translation from Gemini.");
  }
}
