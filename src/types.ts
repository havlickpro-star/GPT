export type LangId = "hi" | "fr" | "en" | "es" | "de" | "ar" | "zh" | "ja";

export interface Language {
  id: LangId;
  name: string; // nom en français
  native: string; // nom dans la langue
  rec: string; // code reconnaissance vocale
  tts: string; // code synthèse vocale
  api: string; // code API de traduction
  rtl?: boolean;
}

export interface HistoryEntry {
  id: string;
  from: LangId;
  to: LangId;
  original: string;
  translated: string;
  at: number;
  fav: boolean;
}

export type Speed = "slow" | "normal" | "fast";

export interface Settings {
  langA: LangId; // langue de Grand-père (slot 0)
  langB: LangId; // langue de Papa (slot 1)
  simple: boolean;
  speed: Speed;
  dark: boolean;
  autoSpeak: boolean;
  hasVisited: boolean;
}

export type Screen = "welcome" | "setup" | "conversation" | "history" | "settings";

export interface Phrase {
  fr: string;
  hi: string;
  roman: string;
  cat: string;
}

export const SPEED_RATE: Record<Speed, number> = {
  slow: 0.72,
  normal: 1,
  fast: 1.28,
};

export const SPEED_LABEL: Record<Speed, string> = {
  slow: "Lent",
  normal: "Normal",
  fast: "Rapide",
};

export const SPEAKER_NAMES = ["Grand-père", "Papa"] as const;
