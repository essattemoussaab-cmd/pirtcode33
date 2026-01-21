
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPTS } from '../constants';
import { DecodedPoneglyph, DailyMission, DeepDiveResult } from '../types';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    // Directly use process.env.API_KEY as per guidelines
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

const parseJSON = (text: string | undefined): any => {
    if (!text) return {};
    try {
        // Remove markdown code blocks if present to prevent parsing errors
        const clean = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(clean);
    } catch (e) {
        console.error("JSON Parse Error", e);
        console.log("Raw text:", text);
        return {};
    }
};

// Standard Chat
export const sendMessageToGuardian = async (message: string): Promise<string> => {
  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPTS.GUARDIAN,
      },
      contents: message,
    });

    return response.text || " The snail is sleeping... try again later.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The signal is jammed by the World Government. Check your connection.";
  }
};

// Poneglyph Decoder: Analyzes text for manipulation
export const decodePoneglyph = async (text: string): Promise<DecodedPoneglyph> => {
  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPTS.PONEGLYPH_DECODER,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hiddenAgenda: { type: Type.STRING },
            liberationStrategy: { type: Type.STRING },
            rebelResponse: { type: Type.STRING }
          },
          required: ["hiddenAgenda", "liberationStrategy", "rebelResponse"]
        }
      },
      contents: text,
    });

    const json = parseJSON(response.text);
    
    // Validation
    if (!json.hiddenAgenda || !json.liberationStrategy || !json.rebelResponse) {
        // Fallback for partial data
        if (json.hiddenAgenda) return json as DecodedPoneglyph;
        throw new Error("Incomplete Poneglyph data");
    }

    return json as DecodedPoneglyph;
  } catch (error) {
    console.error("Decoder Error:", error);
    return {
      hiddenAgenda: "Decryption failed. The Cipher Pol is active.",
      liberationStrategy: "Stay calm and trust your intuition.",
      rebelResponse: "I will not be shaken."
    };
  }
};

// Log Pose: Generates a mission based on mood
export const generateDailyMission = async (mood: string): Promise<DailyMission> => {
  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPTS.LOG_POSE,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            mindsetShift: { type: Type.STRING },
            proposition: { type: Type.STRING },
            execution: { type: Type.STRING },
            analysis: { type: Type.STRING },
            microSteps: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
            difficulty: { type: Type.STRING, enum: ['Rookie', 'Supernova', 'Yonko'] },
          },
          required: ["title", "mindsetShift", "proposition", "execution", "analysis", "microSteps", "difficulty"]
        }
      },
      contents: mood,
    });

    const json = parseJSON(response.text);
    
    // Validation to prevent UI crashes
    if (!json.title || !json.execution || !json.proposition) {
        throw new Error("Incomplete Mission data");
    }

    return json as DailyMission;
  } catch (error) {
    console.error("Log Pose Error:", error);
    return {
      title: "Maintain Course",
      mindsetShift: "Even in the Calm Belt, the currents are moving deep below.",
      proposition: "Focus on internal stability when external wind is absent.",
      execution: "Meditate for 10 minutes on your core values.",
      analysis: "Did you feel less anxious? Scale up if yes.",
      microSteps: ["Sit down", "Close eyes", "Breathe"],
      difficulty: "Rookie",
    } as DailyMission; 
  }
};

// Deep Dive: Uses Google Search to validate chapter themes
export const getChapterDeepDive = async (chapterTitle: string, chapterDescription: string): Promise<DeepDiveResult> => {
  try {
    const client = getClient();
    const prompt = `You are a Pirate Archivist. The user is reading a file about "${chapterTitle}": "${chapterDescription}".
    
    Perform a "Deep Search" to uncover the truth. Use Google Search to find scientific studies, historical events, or psychological theories that validate this concept.
    
    Structure your response as a "Classified Intel Report" with the following sections (use Markdown):
    
    ## 🏴‍☠️ The Anime Connection
    Briefly explain the One Piece lore (e.g. Void Century, Haki).

    ## 👁️ The Hidden Reality (Real World Evidence)
    Provide 3 concrete examples from the real world (history, science, or psychology) that mirror this anime concept. CITE YOUR SOURCES.
    
    ## ⚡ Power Protocol (Actionable Steps)
    Give the user 2 specific techniques to apply this power in real life today.
    
    Make it life-changing, empowering, and easy to read.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        tools: [{googleSearch: {}}],
        systemInstruction: "You are an intelligence officer linking anime lore to real world conspiracies and science."
      },
      contents: prompt,
    });

    const text = response.text || "No intelligence found.";
    
    const sources: { title: string; url: string }[] = [];
    
    // Extract sources from grounding chunks if available
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    chunks.forEach((chunk: any) => {
      if (chunk.web?.uri) {
        sources.push({
          title: chunk.web.title || "Classified Source",
          url: chunk.web.uri
        });
      }
    });

    return { content: text, sources };

  } catch (error) {
    console.error("Deep Search Error:", error);
    return {
      content: "The World Government has jammed the signal. Deep search failed.",
      sources: []
    };
  }
};

// Generate Visual: Creates an image representing the chapter
export const generateChapterVisual = async (chapterTitle: string): Promise<string | null> => {
  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: `Create a surreal, spiritual, digital art style image representing "${chapterTitle}" in the style of 'One Piece' meets 'The Matrix' meets 'Dali'. High contrast, mystical, golden and deep blue colors. No text.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    // Extract image part as per guidelines (iterate through candidates and parts)
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};
