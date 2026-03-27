export type Platform = 'YouTube' | 'TikTok' | 'Shorts';
export type VideoLength = '1min' | '3min' | '8-10min';
export type NicheStyle =
  | 'Stoicism'
  | 'True Crime'
  | 'Finance'
  | 'Top 10'
  | 'Horror'
  | 'Motivation'
  | 'History'
  | 'Science'
  | 'Self-Improvement'
  | 'Mystery';
export type Tone = 'Cinematic' | 'Conversational' | 'Dark' | 'Energetic';

export interface VideoConfig {
  topic: string;
  platform: Platform;
  length: VideoLength;
  niche: NicheStyle;
  tone: Tone;
}

export interface SceneBlock {
  id: number;
  timestamp: string;
  title: string;
  script: string;
  stockQuery: string;
  aiPrompt: string;
  textOverlay: string;
  voiceNote: string;
}

export interface ProductionPack {
  config: VideoConfig;
  scenes: SceneBlock[];
  voiceover: {
    tone: string;
    pacing: string;
    ssml: string;
  };
  srt: string;
  seo: {
    titles: string[];
    description: string;
    tags: string[];
    hashtags: string[];
  };
  thumbnails: {
    concept: string;
    prompt: string;
    style: string;
  }[];
  followUpIdeas: string[];
  checklist: { category: string; items: string[] }[];
}
