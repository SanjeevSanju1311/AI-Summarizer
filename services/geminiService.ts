
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, SummaryData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Robustly parses JSON from a string, handling potential markdown code blocks
 */
function safeJsonParse(text: string) {
  try {
    // Remove potential markdown code blocks if the model includes them
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("JSON Parse Error:", e, "Raw text:", text);
    throw new Error("The AI provided an invalid response format. Please try again.");
  }
}

export async function processExamContent(input: { text?: string; base64Image?: string; mimeType?: string }) {
  // Using Flash for significantly faster response times while maintaining high quality for study tasks
  const model = "gemini-3-flash-preview";
  
  const parts: any[] = [];
  if (input.text) {
    parts.push({ text: `Source Text Content: ${input.text}` });
  }
  if (input.base64Image && input.mimeType) {
    parts.push({
      inlineData: {
        data: input.base64Image,
        mimeType: input.mimeType,
      },
    });
  }

  // Adding the system instruction part
  parts.push({ 
    text: `Act as an expert academic tutor. Analyze the provided content and perform TWO tasks:
    1. Create a study summary (title, key concepts, detailed breakdown, and conclusion).
    2. Generate an exam quiz with 5 questions (3 MCQs with 4 options, 2 Short Answers).
    
    Output MUST be a single JSON object matching this schema:
    {
      "summary": {
        "title": "string",
        "keyConcepts": ["string"],
        "detailedSummary": "markdown string",
        "conclusion": "string"
      },
      "quiz": [
        {
          "id": "string",
          "type": "MCQ | SHORT_ANSWER",
          "question": "string",
          "options": ["string"], // only for MCQ
          "correctAnswer": "string",
          "explanation": "string"
        }
      ]
    }`
  });

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        // Enforcing structure through responseSchema for maximum reliability
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                detailedSummary: { type: Type.STRING },
                conclusion: { type: Type.STRING }
              },
              required: ["title", "keyConcepts", "detailedSummary", "conclusion"]
            },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                },
                required: ["id", "type", "question", "correctAnswer", "explanation"]
              }
            }
          },
          required: ["summary", "quiz"]
        }
      },
    });

    const result = safeJsonParse(response.text);
    return { 
      summaryData: result.summary as SummaryData, 
      quizData: result.quiz as QuizQuestion[] 
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

export async function validateShortAnswer(question: string, userAnswer: string, correctAnswer: string): Promise<{ isCorrect: boolean; feedback: string }> {
  const model = "gemini-3-flash-preview";
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Question: ${question}\nCorrect Answer: ${correctAnswer}\nUser's Answer: ${userAnswer}\n\nAssess if the user's answer is conceptually correct, even if phrased differently. Respond in JSON: { "isCorrect": boolean, "feedback": "Brief explanation" }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: { type: Type.BOOLEAN },
            feedback: { type: Type.STRING }
          },
          required: ["isCorrect", "feedback"]
        }
      }
    });

    return safeJsonParse(response.text);
  } catch (error) {
    return { isCorrect: false, feedback: "Could not validate answer at this time." };
  }
}
