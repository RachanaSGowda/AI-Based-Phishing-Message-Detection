
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

export const analyzeMessage = async (message: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `You are a cybersecurity assistant.
Analyze the following message and determine whether it is Phishing (Suspicious) or Safe.
Check for urgency, threats, suspicious links, requests for personal or financial information, and emotional pressure.

Respond in this exact format:
Status: Safe / Suspicious
Reason: One or two clear sentences explaining why.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.1, // Lower temperature for more consistent formatting
      },
    });

    const text = response.text || "";
    
    // Parse the specific text format requested
    const statusMatch = text.match(/Status:\s*(Safe|Suspicious)/i);
    const reasonMatch = text.match(/Reason:\s*(.*)/i);

    const status = (statusMatch?.[1] as 'Safe' | 'Suspicious') || 'Suspicious';
    const reason = reasonMatch?.[1] || "Analysis could not be clearly interpreted. Exercise caution.";

    return {
      status,
      reason
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze message. Please try again later.");
  }
};
