import type { LangId, Language } from "../types";

export const LANGUAGES: Language[] = [
  { id: "hi", name: "Hindi", native: "हिन्दी", rec: "hi-IN", tts: "hi-IN", api: "hi" },
  { id: "fr", name: "Français", native: "Français", rec: "fr-FR", tts: "fr-FR", api: "fr" },
  { id: "en", name: "Anglais", native: "English", rec: "en-US", tts: "en-US", api: "en" },
  { id: "es", name: "Espagnol", native: "Español", rec: "es-ES", tts: "es-ES", api: "es" },
  { id: "de", name: "Allemand", native: "Deutsch", rec: "de-DE", tts: "de-DE", api: "de" },
  { id: "ar", name: "Arabe", native: "العربية", rec: "ar-SA", tts: "ar-SA", api: "ar", rtl: true },
  { id: "zh", name: "Chinois", native: "中文", rec: "zh-CN", tts: "zh-CN", api: "zh-CN" },
  { id: "ja", name: "Japonais", native: "日本語", rec: "ja-JP", tts: "ja-JP", api: "ja" },
];

export const langById = (id: LangId): Language =>
  LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];

/* ————— drapeaux dessinés en SVG (aucun emoji, rendu identique partout) ————— */

export function Flag({ id, className = "w-7 h-5" }: { id: LangId; className?: string }) {
  const base = "inline-block rounded-[4px] shadow-sm ring-1 ring-black/10 shrink-0";
  const cls = `${base} ${className}`;
  switch (id) {
    case "hi":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="5.4" fill="#F7941D" />
          <rect y="5.4" width="24" height="5.2" fill="#FBFAF4" />
          <rect y="10.6" width="24" height="5.4" fill="#1B8A4B" />
          <circle cx="12" cy="8" r="2.1" fill="none" stroke="#27398F" strokeWidth="0.9" />
          <circle cx="12" cy="8" r="0.5" fill="#27398F" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="8" height="16" fill="#1E4C9C" />
          <rect x="8" width="8" height="16" fill="#F6F4EE" />
          <rect x="16" width="8" height="16" fill="#E23A3A" />
        </svg>
      );
    case "en":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="16" fill="#1E3A8A" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#F6F4EE" strokeWidth="3.4" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#D6382E" strokeWidth="1.4" />
          <rect x="9.6" width="4.8" height="16" fill="#F6F4EE" />
          <rect y="5.6" width="24" height="4.8" fill="#F6F4EE" />
          <rect x="10.7" width="2.6" height="16" fill="#D6382E" />
          <rect y="6.7" width="24" height="2.6" fill="#D6382E" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="4" fill="#C60B1E" />
          <rect y="4" width="24" height="8" fill="#FFC400" />
          <rect y="12" width="24" height="4" fill="#C60B1E" />
          <rect x="4.5" y="6.6" width="2.4" height="2.8" rx="0.5" fill="#C60B1E" opacity="0.75" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="5.4" fill="#26251F" />
          <rect y="5.4" width="24" height="5.2" fill="#DD2C2C" />
          <rect y="10.6" width="24" height="5.4" fill="#FFCE00" />
        </svg>
      );
    case "ar":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="16" fill="#1F6B3F" />
          <path
            d="M3.5 5.6q1.2-1.6 2.4 0t2.4 0 2.4 0 2.4 0 2.4 0 2.4 0 2.4 0"
            fill="none"
            stroke="#F2F0E6"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path d="M4.5 10.6h12.4" stroke="#F2F0E6" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.6 9.4l1.8 1.2-1.8 1.2" fill="none" stroke="#F2F0E6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "zh":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="16" fill="#DE2910" />
          <path
            d="M6.6 3.2l1.05 2.2 2.4.3-1.75 1.65.45 2.37L6.6 8.55l-2.15 1.17.45-2.37L3.15 5.7l2.4-.3z"
            fill="#FFDE00"
          />
          <circle cx="11.4" cy="3.4" r="0.85" fill="#FFDE00" />
          <circle cx="13" cy="5.4" r="0.85" fill="#FFDE00" />
          <circle cx="13" cy="8" r="0.85" fill="#FFDE00" />
          <circle cx="11.4" cy="10" r="0.85" fill="#FFDE00" />
        </svg>
      );
    case "ja":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden>
          <rect width="24" height="16" fill="#F7F5EF" />
          <circle cx="12" cy="8" r="4.4" fill="#BC2B38" />
        </svg>
      );
  }
}
