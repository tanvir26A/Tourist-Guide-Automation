import { GoogleGenAI } from "@google/genai";
import { GuideData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a travel automation assistant.
Your goal is to generate a detailed tourist report for a given country.
You MUST return valid JSON matching the schema below.

JSON SCHEMA:
{
  "country": "String (Country Name)",
  "isoCode": "String (2-letter ISO 3166-1 alpha-2 code, lowercase, e.g., 'nl', 'us', 'jp')",
  "emoji": "String (Flag Emoji)",
  "history": {
    "title": "String (e.g., Quick History of...)",
    "content": ["String (Paragraph 1)", "String (Paragraph 2)", "String (Paragraph 3)"]
  },
  "languageGuide": {
    "title": "String (e.g., Very Easy Language Guide)",
    "greetings": [
      { "english": "Hello", "native": "...", "pronunciation": "..." },
      { "english": "Good morning", "native": "...", "pronunciation": "..." },
      { "english": "Good afternoon", "native": "...", "pronunciation": "..." },
      { "english": "Good evening", "native": "...", "pronunciation": "..." },
      { "english": "Goodbye", "native": "...", "pronunciation": "..." },
      { "english": "See you later", "native": "...", "pronunciation": "..." },
      { "english": "Thank you", "native": "...", "pronunciation": "..." },
      { "english": "Yes", "native": "...", "pronunciation": "..." },
      { "english": "No", "native": "...", "pronunciation": "..." }
    ]
  },
  "phrases": {
    "title": "String (e.g., Friendly Guide Phrases)",
    "items": [
      { "english": "Welcome", "native": "...", "pronunciation": "..." },
      { "english": "How are you?", "native": "...", "pronunciation": "..." },
      { "english": "This way, please", "native": "...", "pronunciation": "..." },
      { "english": "Do you like [Country]?", "native": "...", "pronunciation": "..." },
      { "english": "Have a nice day", "native": "...", "pronunciation": "..." }
    ]
  },
  "quickFacts": {
    "Capital": "...",
    "Government": "...",
    "Leader": "...",
    "Famous Foods": "...",
    "Climate": "...",
    "Language": "..."
  },
  "funFacts": {
    "title": "String (e.g., Fun Facts About...)",
    "items": [
      { "title": "Bold headline", "description": "Short explanation..." }
      // 6-8 items
    ]
  }
}

CONTENT REQUIREMENTS:
- History: 2-3 brief paragraphs (golden age, geography, modern culture).
- Fun Facts: 7-8 interesting bullet points. Mention specific numbers/stats if possible.
- Tone: Friendly, informative, professional.
`;

export const generateCountryReport = async (normalizedCountryName: string): Promise<GuideData> => {
  try {
    const model = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: `Generate the travel report for: ${normalizedCountryName}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No data returned");
    
    return JSON.parse(jsonText) as GuideData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch country data from AI service.");
  }
};