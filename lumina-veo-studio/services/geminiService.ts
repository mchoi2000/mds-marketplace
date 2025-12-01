import { GoogleGenAI } from "@google/genai";
import { VeoConfig, GeneratedVideo } from "../types";
import { MODEL_NAME } from "../constants";

export const generateVeoVideo = async (config: VeoConfig): Promise<GeneratedVideo> => {
  // Always initialize client inside the function to capture the latest API Key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // 1. Start the generation operation
  let operation = await ai.models.generateVideos({
    model: MODEL_NAME,
    prompt: config.prompt,
    image: {
      imageBytes: config.imageBase64,
      mimeType: config.imageMimeType,
    },
    config: {
      numberOfVideos: 1,
      resolution: '1080p', // Requesting high quality as per prompt
      aspectRatio: config.aspectRatio,
    }
  });

  // 2. Poll for completion
  // Veo generation can take time, so we poll with backoff/delay
  while (!operation.done) {
    // Wait 5 seconds between checks
    await new Promise(resolve => setTimeout(resolve, 5000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  // 3. Extract result
  const videoResult = operation.response?.generatedVideos?.[0]?.video;

  if (!videoResult || !videoResult.uri) {
    throw new Error("Video generation failed: No URI returned.");
  }

  // 4. Return the URI (Caller handles appending key if needed for fetch, or used directly if public - 
  // but usually for Veo/GenAI SDK we need to proxy or append key if strictly using the URI returned. 
  // However, standard <video src> usually requires the key appended if it's a protected GCS link.)
  // We will append the key in the component layer to keep the service clean or here. 
  // The guide says: `const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);`
  // Since we want to display it in a <video> tag, we can pass the URI with the key appended.
  
  return {
    uri: `${videoResult.uri}&key=${process.env.API_KEY}`,
    mimeType: 'video/mp4' // Assuming MP4 for Veo
  };
};

export const checkApiKey = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
    return await window.aistudio.hasSelectedApiKey();
  }
  return false; // Fallback if not in the correct environment
};

export const promptApiKeySelection = async (): Promise<void> => {
  if (window.aistudio && window.aistudio.openSelectKey) {
    await window.aistudio.openSelectKey();
  } else {
    console.warn("AI Studio key selection not available.");
  }
};
