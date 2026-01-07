
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, GroundingSource } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getNeighborhoodInsights(query: string, userLat?: number, userLng?: number): Promise<{ text: string, sources: GroundingSource[] }> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide detailed house hunting insights for this query in Nairobi: ${query}. 
                  Focus on rent prices, safety, traffic, and amenities in specific estates like Westlands, Kilimani, Lavington, South B, or Roysambu.`,
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction: "You are a professional Nairobi real estate consultant. Provide accurate, up-to-date information about neighborhoods, traffic conditions, and typical rental prices. Always mention if an area is prone to water shortages or heavy traffic.",
        }
      });

      const text = response.text || "I couldn't find specific details for that area right now.";
      const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.map((chunk: any) => chunk.web)
        .filter((web: any) => web && web.uri) || [];

      return { text, sources };
    } catch (error) {
      console.error("Gemini API Error:", error);
      return { text: "Sorry, I encountered an error while fetching real-time data.", sources: [] };
    }
  }

  async getPersonalizedRecs(lifestyle: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Recommend the best 3 neighborhoods in Nairobi for someone with this lifestyle: ${lifestyle}. 
                 Include typical rent for a 2-bedroom apartment and proximity to key hubs.`,
      config: {
        systemInstruction: "Be concise, helpful, and realistic about Nairobi living.",
      }
    });
    return response.text || "No recommendations found.";
  }
}
