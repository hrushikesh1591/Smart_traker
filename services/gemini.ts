import { GoogleGenAI, Type } from "@google/genai";
import { SmartParseResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseTransactionText = async (text: string): Promise<SmartParseResult | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key missing");
    throw new Error("API Key is missing. Please set it in the environment.");
  }

  const currentDate = new Date().toISOString().split('T')[0];

  const prompt = `
    You are a financial assistant. Parse the following user input into a structured financial transaction.
    
    User Input: "${text}"
    Current Date: ${currentDate}

    Rules:
    - Infer the "date" based on relative terms like "today", "yesterday", "last friday". Default to current date if unsure.
    - Categorize wisely into standard categories (Food, Transport, Housing, Investments, etc.).
    - Determine "type" (expense, income, investment).
    - Determine "status" (completed, planned). If the user says "I will buy" or "next month", it is "planned".
    - Determine the "owner" of the transaction. It can be 'Heli', 'Hrushi', or 'Joint'. If unsure, leave it blank.
    - "amount" should be a number.
    - "currency" should be a 3-letter code (USD, EUR, INR etc.), default to INR.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            currency: { type: Type.STRING },
            category: { type: Type.STRING },
            date: { type: Type.STRING, description: "YYYY-MM-DD format" },
            type: { type: Type.STRING, enum: ["expense", "income", "investment"] },
            status: { type: Type.STRING, enum: ["completed", "planned"] },
            owner: { type: Type.STRING, enum: ["Heli", "Hrushi", "Joint"] },
          },
          required: ["description", "amount", "category", "date", "type", "status"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) return null;
    
    return JSON.parse(resultText) as SmartParseResult;

  } catch (error) {
    console.error("Gemini parsing error:", error);
    return null;
  }
};
