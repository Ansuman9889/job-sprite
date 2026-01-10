import { GoogleGenAI, Type } from "@google/genai";
import { AIResumeResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeJobDescription = async (jobDescription: string): Promise<AIResumeResponse> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    const prompt = `
      Analyze the following Job Description (JD). 
      Provide a structured output that helps a candidate tailor their resume.
      
      Job Description:
      "${jobDescription}"
      
      Output Requirements:
      1. Summary: 3 concise, punchy bullet points for a resume summary section.
      2. Keywords: A list of top 6 ATS keywords found in the text.
      3. Skills: A list of top 6 technical or soft skills required.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 bullet points for resume summary"
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Top 6 ATS keywords"
            },
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Top 6 skills required"
            }
          },
          required: ["summary", "keywords", "skills"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as AIResumeResponse;

  } catch (error) {
    console.error("Error analyzing JD:", error);
    throw error;
  }
};