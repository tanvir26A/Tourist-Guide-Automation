export interface GreetingItem {
  english: string;
  native: string;
  pronunciation: string;
}

export interface PhraseItem {
  english: string;
  native: string;
  pronunciation: string;
}

export interface FactItem {
  title: string;
  description: string;
}

export interface GuideData {
  country: string;
  isoCode: string; // Added for map watermark (e.g., "nl", "us")
  emoji: string;
  history: {
    title: string;
    content: string[]; // Array of paragraphs
  };
  languageGuide: {
    title: string;
    greetings: GreetingItem[];
  };
  phrases: {
    title: string;
    items: PhraseItem[];
  };
  quickFacts: Record<string, string>; // e.g., Capital: Amsterdam
  funFacts: {
    title: string;
    items: FactItem[];
  };
}

export interface ProcessingState {
  isLoading: boolean;
  error: string | null;
  step: string;
}

declare global {
  interface Window {
    jspdf: any;
  }
}