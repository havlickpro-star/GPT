import { useCallback, useEffect, useRef, useState } from "react";

export type RecognitionErrorKind = "denied" | "nospeech" | "generic";

interface RecognitionCallbacks {
  onFinal: (text: string) => void;
  onEmpty: () => void;
  onError: (kind: RecognitionErrorKind) => void;
}

/* ————— Reconnaissance vocale (Web Speech API, push-to-talk) ————— */

export function useSpeechRecognition() {
  const [supported] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean((window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition),
  );
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");

  const recRef = useRef<{ stop?: () => void; abort?: () => void } | null>(null);
  const finalRef = useRef("");
  const interimRef = useRef("");
  const cbsRef = useRef<RecognitionCallbacks | null>(null);
  const errorRef = useRef(false);

  const stop = useCallback(() => {
    try {
      recRef.current?.stop?.();
    } catch {
      /* déjà arrêté */
    }
  }, []);

  const start = useCallback(
    (lang: string, cbs: RecognitionCallbacks): boolean => {
      const w = window as unknown as Record<string, any>;
      const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (!SR) return false;
      try {
        recRef.current?.abort?.();
      } catch {
        /* ignore */
      }
      finalRef.current = "";
      interimRef.current = "";
      errorRef.current = false;
      cbsRef.current = cbs;
      setInterim("");

      const rec = new SR();
      recRef.current = rec;
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      rec.onresult = (e: any) => {
        let fin = finalRef.current;
        let inter = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) fin += r[0].transcript;
          else inter += r[0].transcript;
        }
        finalRef.current = fin;
        interimRef.current = inter;
        setInterim((fin + " " + inter).replace(/\s+/g, " ").trim());
      };

      rec.onerror = (e: any) => {
        if (e?.error === "aborted") return;
        errorRef.current = true;
        const kind: RecognitionErrorKind =
          e?.error === "not-allowed" || e?.error === "service-not-allowed"
            ? "denied"
            : e?.error === "no-speech"
              ? "nospeech"
              : "generic";
        cbsRef.current?.onError(kind);
      };

      rec.onend = () => {
        setListening(false);
        setInterim("");
        if (errorRef.current) return;
        const text = finalRef.current.trim() || interimRef.current.trim();
        if (text) cbsRef.current?.onFinal(text);
        else cbsRef.current?.onEmpty();
      };

      try {
        rec.start();
        setListening(true);
        return true;
      } catch {
        return false;
      }
    },
    [],
  );

  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort?.();
      } catch {
        /* ignore */
      }
    };
  }, []);

  return { supported, listening, interim, start, stop };
}

/* ————— Synthèse vocale ————— */

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  if (!voices.length) return null;
  const target = lang.toLowerCase().replace("_", "-");
  const short = target.slice(0, 2);
  const exact = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(target));
  const near = voices.filter((v) => v.lang.toLowerCase().startsWith(short));
  const pool = exact.length ? exact : near.length ? near : voices;
  return pool.find((v) => /google|microsoft|natural|enhanced/i.test(v.name)) ?? pool[0] ?? null;
}

export function useTTS() {
  const [supported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window,
  );
  const [speaking, setSpeaking] = useState(false);
  const cbRef = useRef<(() => void) | null>(null);

  const cancel = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, lang: string, rate: number, onEnd?: () => void) => {
      if (!supported || !text) {
        onEnd?.();
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      cbRef.current = onEnd ?? null;
      const done = () => {
        setSpeaking(false);
        cbRef.current?.();
        cbRef.current = null;
      };
      u.onend = done;
      u.onerror = done;
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    },
    [supported],
  );

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  return { supported, speaking, speak, cancel };
}
