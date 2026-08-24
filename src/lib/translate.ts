import type { Language } from "../types";
import { offlineLookup } from "../data/phrases";

export interface TranslationResult {
  text: string;
  offline: boolean;
}

const BAD_PATTERNS = /MYMEMORY WARNING|INVALID LANGUAGE|NO QUERY|PLEASE SELECT TWO|QUERY LENGTH/i;

export async function translateText(
  text: string,
  from: Language,
  to: Language,
): Promise<TranslationResult> {
  const clean = text.trim();
  if (!clean) throw new Error("empty");
  if (from.id === to.id) return { text: clean, offline: false };

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9000);
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      clean.slice(0, 450),
    )}&langpair=${encodeURIComponent(`${from.api}|${to.api}`)}`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("http");
    const data = await res.json();
    const out: unknown = data?.responseData?.translatedText;
    if (typeof out === "string" && out.trim() && !BAD_PATTERNS.test(out)) {
      return { text: out.trim(), offline: false };
    }
    throw new Error("bad-payload");
  } catch {
    const fallback = offlineLookup(clean);
    if (fallback) return { text: fallback, offline: true };
    throw new Error("translation-unavailable");
  }
}

export function buzz(pattern: number | number[]) {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(pattern);
    }
  } catch {
    /* silencieux */
  }
}
