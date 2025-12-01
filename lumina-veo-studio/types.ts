export interface VeoConfig {
  prompt: string;
  imageBase64: string;
  imageMimeType: string;
  aspectRatio: '16:9' | '9:16';
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}

export interface GeneratedVideo {
  uri: string;
  mimeType?: string;
}

// Extend Window for AI Studio helpers
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}
