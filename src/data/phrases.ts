import type { Phrase } from "../types";

export const PHRASE_CATS = ["Salutations", "Politesse", "Voyage", "Famille & cœur", "Urgences"] as const;

export const PHRASES: Phrase[] = [
  { fr: "Bonjour", hi: "नमस्ते", roman: "Namasté", cat: "Salutations" },
  { fr: "Comment allez-vous ?", hi: "आप कैसे हैं?", roman: "Aap kaise hain?", cat: "Salutations" },
  { fr: "Je vais bien", hi: "मैं ठीक हूँ", roman: "Main theek hoon", cat: "Salutations" },
  { fr: "Au revoir", hi: "अलविदा", roman: "Alvida", cat: "Salutations" },
  { fr: "À bientôt", hi: "फिर मिलेंगे", roman: "Phir milenge", cat: "Salutations" },
  { fr: "Bonsoir", hi: "शुभ संध्या", roman: "Shubh sandhya", cat: "Salutations" },

  { fr: "Merci beaucoup", hi: "बहुत-बहुत धन्यवाद", roman: "Bahut bahut dhanyavaad", cat: "Politesse" },
  { fr: "S'il vous plaît", hi: "कृपया", roman: "Kripaya", cat: "Politesse" },
  { fr: "Excusez-moi", hi: "माफ़ कीजिए", roman: "Maaf keejiye", cat: "Politesse" },
  { fr: "Oui", hi: "हाँ", roman: "Haan", cat: "Politesse" },
  { fr: "Non", hi: "नहीं", roman: "Nahin", cat: "Politesse" },
  { fr: "Je ne comprends pas", hi: "मुझे समझ नहीं आ रहा", roman: "Mujhe samajh nahin aa raha", cat: "Politesse" },

  { fr: "Où sont les toilettes ?", hi: "शौचालय कहाँ है?", roman: "Shauchalay kahaan hai?", cat: "Voyage" },
  { fr: "Combien ça coûte ?", hi: "यह कितने का है?", roman: "Yeh kitne ka hai?", cat: "Voyage" },
  { fr: "De l'eau, s'il vous plaît", hi: "कृपया पानी दीजिए", roman: "Kripaya paani deejiye", cat: "Voyage" },
  { fr: "J'ai faim", hi: "मुझे भूख लगी है", roman: "Mujhe bhookh lagi hai", cat: "Voyage" },
  { fr: "Où est la gare ?", hi: "रेलवे स्टेशन कहाँ है?", roman: "Railway station kahaan hai?", cat: "Voyage" },
  { fr: "Parlez-vous français ?", hi: "क्या आप फ्रेंच बोलते हैं?", roman: "Kya aap french bolte hain?", cat: "Voyage" },

  { fr: "Je vous aime", hi: "मैं आपसे प्यार करता हूँ", roman: "Main aapse pyaar karta hoon", cat: "Famille & cœur" },
  { fr: "Tu me manques", hi: "मुझे तुम्हारी याद आती है", roman: "Mujhe tumhari yaad aati hai", cat: "Famille & cœur" },
  { fr: "Comment va la famille ?", hi: "परिवार कैसे हैं?", roman: "Parivaar kaise hain?", cat: "Famille & cœur" },
  { fr: "Prenez soin de vous", hi: "अपना ख्याल रखिए", roman: "Apna khayaal rakhiye", cat: "Famille & cœur" },
  { fr: "Je suis fier de toi", hi: "मुझे तुम पर गर्व है", roman: "Mujhe tum par garv hai", cat: "Famille & cœur" },

  { fr: "Aidez-moi, s'il vous plaît", hi: "कृपया मेरी मदद कीजिए", roman: "Kripaya meri madad keejiye", cat: "Urgences" },
  { fr: "Appelez un médecin", hi: "डॉक्टर को बुलाइए", roman: "Doctor ko bulaiye", cat: "Urgences" },
  { fr: "J'ai mal", hi: "मुझे दर्द हो रहा है", roman: "Mujhe dard ho raha hai", cat: "Urgences" },
  { fr: "Où est l'hôpital ?", hi: "अस्पताल कहाँ है?", roman: "Aspataal kahaan hai?", cat: "Urgences" },
];

/* ————— mini-dictionnaire hors-ligne (secours si l'API ne répond pas) ————— */

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[?!.,;:।…«»"']/g, "")
    .replace(/\s+/g, " ")
    .trim();

const DICT: [string, string][] = [
  ...PHRASES.map((p) => [norm(p.fr), p.hi] as [string, string]),
  ...PHRASES.map((p) => [norm(p.hi), p.fr] as [string, string]),
];

const DICT_MAP = new Map<string, string>(DICT);

export function offlineLookup(text: string): string | null {
  return DICT_MAP.get(norm(text)) ?? null;
}
