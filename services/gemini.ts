import { GoogleGenAI } from "@google/genai";
import { AgentConfig } from "../types";

/**
 * Generates a sophisticated prompt for n8n based on user configuration.
 * Uses gemini-2.5-flash for fast text generation.
 */
export const generateN8NSystemPrompt = async (config: AgentConfig): Promise<string> => {
  // We assume the key is available via process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    I need a detailed prompt to give to an AI coding assistant (like asking an LLM to build an n8n workflow) for a Multi-Agent Viral Video Automation System.
    
    Here are the specifics of the automation I want to build:
    - **Goal**: Post viral videos autonomously.
    - **Niche**: ${config.niche}
    - **Tone**: ${config.tone}
    - **Target Platform**: ${config.platform} (e.g. YouTube Shorts)
    - **Video Length**: ${config.videoLength}
    - **Frequency**: ${config.frequency}
    
    The Automation Steps are:
    1. **Researcher Agent**: Scrapes/researches currently viral topics in this niche. Saves data to Google Sheets.
    2. **ScriptWriter Agent**: Reads the sheet, generates a script/content plan based on the research. Updates the sheet.
    3. **Video Creator Agent**: Takes the script and uses a video generation API (specifically Veo 3 model) to generate an 8-second video.
    4. **Publisher Agent**: Uploads the video to YouTube with title/tags.

    Please output a comprehensive, structured prompt that I can copy and paste into an LLM or n8n's AI assistant to generate this exact workflow json or instructions. 
    Include specific technical details like "Use HTTP Request Node for YouTube API", "Use Google Sheets Node", and "Use Gemini Node for the agents".
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: "You are an expert Automation Architect specializing in n8n and Multi-Agent Systems.",
    }
  });

  return response.text || "Failed to generate prompt.";
};

/**
 * Generates a video using the Veo model.
 * Checks for a custom API key first as required for Veo.
 */
export const generateVeoVideo = async (prompt: string): Promise<string> => {
  // Check for custom API key selection for Veo
  // @ts-ignore
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
         // @ts-ignore
         await window.aistudio.openSelectKey();
         // We must re-check or assume success, but creating a new client instance is critical
      }
  }

  // Create a new instance to ensure we pick up the potentially newly selected key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '9:16' // Perfect for Shorts/Reels
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!videoUri) {
      throw new Error("No video URI returned from operation.");
    }

    // Fetch the actual video bytes/url with the key appended
    const finalVideoUrl = `${videoUri}&key=${process.env.API_KEY}`;
    return finalVideoUrl;

  } catch (error) {
    console.error("Veo generation error:", error);
    throw error;
  }
};
