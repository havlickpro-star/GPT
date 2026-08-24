import { useEffect, useRef, useState } from "react";
import { LogoMark, SpeakerAvatar } from "../components/Avatars";
import {
  IconBook,
  IconCheck,
  IconClose,
  IconClock,
  IconGear,
  IconMic,
  IconRepeat,
  IconSend,
  IconSms,
  IconSparkle,
  IconSpeaker,
  IconStar,
  IconSwapV,
  IconWhatsApp,
} from "../components/Icons";
import { Flag, langById } from "../data/languages";
import { PHRASES, PHRASE_CATS } from "../data/phrases";
import { useSpeechRecognition, useTTS } from "../hooks/useSpeech";
import { buzz, translateText } from "../lib/translate";
import type { HistoryEntry, Language, Screen, Settings } from "../types";
import { SPEED_LABEL, SPEED_RATE, SPEAKER_NAMES } from "../types";

type Phase = "idle" | "listening" | "translating" | "speaking";
type Toast = { kind: "info" | "error" | "success"; msg: string; id: number } | null;

function Wave() {
  return (
    <div className="flex items-end gap-1 h-6" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="wavebar w-1.5 rounded-full"
          style={{ height: "1.4rem", background: "var(--saffron)", animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  );
}

function Dots() {
  return (
    <div className="flex items-center gap-1.5 h-6" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="dotbounce w-2 h-2 rounded-full"
          style={{ background: "var(--blue)", animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export default function ConversationScreen({
  settings,
  onChange,
  history,
  addEntry,
  onToggleFav,
  onNavigate,
}: {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  history: HistoryEntry[];
  addEntry: (d: { from: HistoryEntry["from"]; to: HistoryEntry["to"]; original: string; translated: string }) => HistoryEntry;
  onToggleFav: (id: string) => void;
  onNavigate: (s: Screen) => void;
}) {
  const rec = useSpeechRecognition();
  const tts = useTTS();

  const [speaker, setSpeaker] = useState<0 | 1>(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [original, setOriginal] = useState("");
  const [translated, setTranslated] = useState("");
  const [offline, setOffline] = useState(false);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast>(null);
  const [flip, setFlip] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [cat, setCat] = useState<string>("Tout");
  const [manual, setManual] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const turnTimer = useRef<number | null>(null);
  const toastTimer = useRef<number | null>(null);

  const simple = settings.simple;
  const fromLang: Language = langById(speaker === 0 ? settings.langA : settings.langB);
  const toLang: Language = langById(speaker === 0 ? settings.langB : settings.langA);
  const currentFav = history.find((h) => h.id === currentEntryId)?.fav ?? false;

  useEffect(() => {
    return () => {
      if (turnTimer.current) window.clearTimeout(turnTimer.current);
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (kind: "info" | "error" | "success", msg: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ kind, msg, id: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(null), 3800);
  };

  const finishTurn = () => {
    if (turnTimer.current) {
      window.clearTimeout(turnTimer.current);
      turnTimer.current = null;
    }
    buzz([25, 60, 25]);
    setSpeaker((s) => (s === 0 ? 1 : 0));
    setPhase("idle");
  };

  async function commit(text: string, known?: string, fromOverride?: Language) {
    const from = fromOverride ?? fromLang;
    if (turnTimer.current) {
      window.clearTimeout(turnTimer.current);
      turnTimer.current = null;
    }
    tts.cancel();
    setOriginal(text);
    setTranslated("");
    setOffline(false);
    setPhase("translating");
    try {
      const res = known ? { text: known, offline: false } : await translateText(text, from, toLang);
      setTranslated(res.text);
      setOffline(res.offline);
      const entry = addEntry({ from: from.id, to: toLang.id, original: text, translated: res.text });
      setCurrentEntryId(entry.id);
      if (res.offline) showToast("info", "Réseau timide : j'ai utilisé le petit dictionnaire de secours.");
      if (settings.autoSpeak && tts.supported) {
        setPhase("speaking");
        tts.speak(res.text, toLang.tts, SPEED_RATE[settings.speed], finishTurn);
      } else {
        setPhase("idle");
        turnTimer.current = window.setTimeout(finishTurn, 2000);
      }
    } catch {
      setPhase("idle");
      showToast("error", "La traduction boude un peu… vérifiez la connexion et réessayez.");
    }
  }

  /* ————— push-to-talk ————— */

  const pushDown = () => {
    if (phase === "translating") return;
    if (phase === "speaking") {
      tts.cancel();
      setPhase("idle");
      return;
    }
    if (phase !== "idle") return;
    if (!rec.supported) {
      if (simple) {
        showToast("info", "Ce navigateur n'écoute pas la voix — repassez en mode normal (réglages) pour écrire vos phrases.");
      } else {
        showToast("info", "Ce navigateur n'écoute pas la voix — écrivez votre phrase juste en dessous.");
        window.setTimeout(() => inputRef.current?.focus(), 100);
      }
      return;
    }
    buzz(45);
    setPhase("listening");
    const ok = rec.start(fromLang.rec, {
      onFinal: (t) => commit(t),
      onEmpty: () => {
        setPhase("idle");
        showToast("info", "Oups, je n'ai pas bien compris, pouvez-vous répéter ?");
      },
      onError: (kind) => {
        setPhase("idle");
        if (kind === "denied")
          showToast("error", "Le micro est timide : autorisez-le dans votre navigateur, puis réessayez.");
        else if (kind === "nospeech")
          showToast("info", "Oups, je n'ai pas bien compris, pouvez-vous répéter ?");
        else showToast("info", "Petit souci d'écoute… on réessaie ?");
      },
    });
    if (!ok) {
      setPhase("idle");
      showToast("error", "L'écoute n'a pas voulu démarrer — écrivez votre phrase ci-dessous.");
    }
  };

  const pushUp = () => {
    if (phase !== "listening") return;
    buzz([30, 40, 30]);
    rec.stop();
  };

  const swapLangs = () => {
    if (phase === "speaking") tts.cancel();
    if (phase !== "idle" && phase !== "speaking") return;
    setFlip((f) => f + 180);
    onChange({ langA: settings.langB, langB: settings.langA });
    setOriginal(translated);
    setTranslated(original);
    setCurrentEntryId(null);
    setPhase("idle");
  };

  const speakNow = () => {
    if (!translated) return;
    if (tts.speaking) {
      tts.cancel();
      setPhase("idle");
      return;
    }
    setPhase("speaking");
    tts.speak(translated, toLang.tts, SPEED_RATE[settings.speed], () => setPhase("idle"));
  };

  const pickPhrase = (fr: string, hi: string) => {
    if (phase === "listening" || phase === "translating") return;
    setSheetOpen(false);
    const fromText = fromLang.id === "hi" ? hi : fr;
    let known: string | undefined;
    let fromOverride: Language | undefined;
    if (fromLang.id === "hi" && toLang.id === "fr") known = fr;
    else if (fromLang.id === "fr" && toLang.id === "hi") known = hi;
    else if (fromLang.id !== "fr" && fromLang.id !== "hi") {
      fromOverride = langById("fr");
    }
    commit(fromText, known, fromOverride);
  };

  const restore = (e: HistoryEntry) => {
    if (phase === "listening" || phase === "translating") return;
    tts.cancel();
    if (turnTimer.current) window.clearTimeout(turnTimer.current);
    setOriginal(e.original);
    setTranslated(e.translated);
    setCurrentEntryId(e.id);
    setPhase("idle");
    showToast("success", "Phrase restaurée, la voilà de retour en haut.");
  };

  const caption =
    phase === "listening"
      ? "Relâchez pour traduire"
      : phase === "translating"
        ? "Traduction en cours…"
        : phase === "speaking"
          ? "Lecture en cours — touchez pour interrompre"
          : `Appuyez pour parler en ${fromLang.name}`;

  const phrases = cat === "Tout" ? PHRASES : PHRASES.filter((p) => p.cat === cat);
  const last10 = history.slice(0, 10);

  return (
    <div className="h-full flex flex-col relative">
      {/* ————— entête ————— */}
      <header className="px-4 pt-4 pb-2 flex items-center gap-3">
        <LogoMark className="w-11 h-11 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-lg leading-none">
            GrandPa <span style={{ color: "var(--blue)" }}>Translate</span>
          </p>
          <p className="text-xs font-extrabold mt-0.5" style={{ color: "var(--muted)" }}>
            {langById(settings.langA).name} ⇄ {langById(settings.langB).name}
            {simple ? " · mode simplifié" : ""}
          </p>
        </div>
        {!simple && (
          <button type="button" className="icon-btn tap" aria-label="Historique" onClick={() => onNavigate("history")}>
            <IconClock className="w-5.5 h-5.5" />
          </button>
        )}
        <button type="button" className="icon-btn tap" aria-label="Réglages" onClick={() => onNavigate("settings")}>
          <IconGear className="w-5.5 h-5.5" />
        </button>
      </header>

      {/* ————— indicateur de tour ————— */}
      <div className="px-4 pb-2">
        {!simple && (
          <div className="flex items-center justify-center gap-2.5">
            {([0, 1] as const).map((slot) => {
              const active = speaker === slot;
              return (
                <div
                  key={slot}
                  className="flex items-center gap-2 rounded-full px-2.5 py-1.5 transition-all duration-300"
                  style={{
                    background: active ? "var(--saffron-soft)" : "var(--card)",
                    border: `1.5px solid ${active ? "var(--saffron)" : "var(--line)"}`,
                    opacity: active ? 1 : 0.6,
                    transform: active ? "scale(1.04)" : "scale(0.97)",
                    boxShadow: active ? "0 8px 18px -8px rgba(185,85,10,0.45)" : "none",
                  }}
                >
                  <SpeakerAvatar slot={slot} className="w-9 h-9" />
                  <div className="pr-1">
                    <p className="font-display font-bold text-sm leading-none">{SPEAKER_NAMES[slot]}</p>
                    <p className="text-[0.7rem] font-bold mt-0.5 flex items-center gap-1" style={{ color: "var(--muted)" }}>
                      <Flag id={slot === 0 ? settings.langA : settings.langB} className="w-4 h-3" />
                      {langById(slot === 0 ? settings.langA : settings.langB).name}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <div key={speaker} className="anim-pop text-center mt-1.5 flex items-center justify-center gap-2.5">
          {simple && <SpeakerAvatar slot={speaker} className="w-12 h-12" />}
          <p className={`font-display font-bold leading-none ${simple ? "text-[1.9rem]" : "text-[1.55rem]"}`}>
            Tour de <span style={{ color: "var(--saffron-deep)" }}>{SPEAKER_NAMES[speaker]}</span>
          </p>
        </div>
      </div>

      {/* ————— corps ————— */}
      <main className="flex-1 min-h-0 overflow-y-auto nice-scroll px-4 pb-5">
        {/* texte original */}
        <section
          className="card p-4 anim-rise"
          style={{ borderTop: "4px solid var(--saffron)" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Flag id={fromLang.id} className="w-7 h-5" />
            <p className="flex-1 text-sm font-extrabold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
              {SPEAKER_NAMES[speaker]} parle · {fromLang.name}
            </p>
            {phase === "listening" && (
              <span
                className="flex items-center gap-1.5 px-2.5 h-7 rounded-full text-xs font-extrabold"
                style={{ background: "var(--saffron-soft)", color: "var(--saffron-deep)" }}
              >
                <span className="w-2 h-2 rounded-full anim-breathe" style={{ background: "var(--red)" }} />
                J'écoute…
              </span>
            )}
          </div>
          <div className="min-h-[4.5rem] flex items-start justify-between gap-3">
            <p
              className={`font-semibold leading-snug flex-1 ${phase === "listening" ? "caret" : ""} ${simple ? "text-[1.7rem]" : "text-[1.25rem]"}`}
              dir={fromLang.rtl ? "rtl" : "ltr"}
              style={{ color: original || phase === "listening" ? "var(--ink)" : "var(--muted)" }}
            >
              {phase === "listening"
                ? rec.interim || "…"
                : original || `La voix de ${SPEAKER_NAMES[speaker]} s'écrira ici…`}
            </p>
            {phase === "listening" && <Wave />}
          </div>
        </section>

        {/* ————— contrôle central ————— */}
        <div className="flex items-center justify-center gap-4 py-4">
          {!simple && (
            <button
              type="button"
              onClick={swapLangs}
              aria-label="Inverser les langues"
              className="tap icon-btn rounded-full w-14 h-14 shrink-0"
              style={{ color: "var(--blue-deep)" }}
            >
              <span style={{ transform: `rotate(${flip}deg)`, transition: "transform 0.45s cubic-bezier(0.2,0.8,0.3,1)", display: "inline-flex" }}>
                <IconSwapV className="w-6 h-6" />
              </span>
            </button>
          )}

          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              aria-label={phase === "listening" ? "Relâchez pour traduire" : "Appuyez pour parler"}
              onPointerDown={pushDown}
              onPointerUp={pushUp}
              onPointerLeave={pushUp}
              onPointerCancel={pushUp}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                  e.preventDefault();
                  pushDown();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") pushUp();
              }}
              className={`tap relative rounded-full flex items-center justify-center text-[#FFF7EC] ${
                simple ? "w-40 h-40" : "w-28 h-28"
              } ${phase === "listening" ? "anim-ring" : phase === "speaking" ? "anim-ring-blue" : ""}`}
              style={{
                background:
                  phase === "listening"
                    ? "linear-gradient(180deg, #E0684B, #C2402F)"
                    : phase === "speaking"
                      ? "linear-gradient(180deg, #3F6FC4, #2456A6)"
                      : "linear-gradient(180deg, #F5923A, #E97817)",
                boxShadow:
                  phase === "listening"
                    ? "0 18px 36px -12px rgba(194,64,47,0.65)"
                    : "0 18px 34px -12px rgba(185,85,10,0.6)",
                touchAction: "none",
              }}
            >
              {phase === "translating" ? (
                <svg viewBox="0 0 24 24" className={`${simple ? "w-16 h-16" : "w-11 h-11"} animate-spin`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <path d="M12 3a9 9 0 1 0 9 9" />
                </svg>
              ) : phase === "speaking" ? (
                <IconSpeaker className={`${simple ? "w-16 h-16" : "w-11 h-11"} anim-breathe`} />
              ) : (
                <IconMic className={simple ? "w-16 h-16" : "w-11 h-11"} />
              )}
            </button>
            <p
              className="text-center font-extrabold leading-tight px-6"
              style={{
                color:
                  phase === "listening"
                    ? "var(--red)"
                    : phase === "translating" || phase === "speaking"
                      ? "var(--blue-deep)"
                      : "var(--muted)",
                fontSize: simple ? "1.15rem" : "0.95rem",
              }}
            >
              {caption}
            </p>
          </div>

          {!simple && (
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-label="Phrases utiles"
              className="tap icon-btn rounded-full w-14 h-14 shrink-0"
              style={{ color: "var(--saffron-deep)" }}
            >
              <IconBook className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* ————— traduction ————— */}
        <section className="card p-4 anim-rise" style={{ borderTop: "4px solid var(--blue)", animationDelay: "0.08s" }}>
          <div className="flex items-center gap-2 mb-2">
            <Flag id={toLang.id} className="w-7 h-5" />
            <p className="flex-1 text-sm font-extrabold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
              Traduction en {toLang.name} · pour {SPEAKER_NAMES[speaker === 0 ? 1 : 0]}
            </p>
            {offline && (
              <span
                className="px-2.5 h-7 rounded-full text-xs font-extrabold flex items-center gap-1"
                style={{ background: "var(--blue-soft)", color: "var(--blue-deep)" }}
              >
                <IconSparkle className="w-3.5 h-3.5" /> hors-ligne
              </span>
            )}
            {!simple && (
              <button
                type="button"
                onClick={() => {
                  const order: Settings["speed"][] = ["slow", "normal", "fast"];
                  const next = order[(order.indexOf(settings.speed) + 1) % 3];
                  onChange({ speed: next });
                }}
                className="tap px-2.5 h-7 rounded-full text-xs font-extrabold"
                style={{ background: "var(--card2)", color: "var(--muted)" }}
                aria-label={`Vitesse de lecture : ${SPEED_LABEL[settings.speed]}`}
              >
                Vitesse : {SPEED_LABEL[settings.speed]}
              </button>
            )}
          </div>

          <div
            className={`min-h-[4.5rem] flex items-center ${simple ? "text-[1.7rem]" : "text-[1.35rem]"}`}
            dir={toLang.rtl ? "rtl" : "ltr"}
          >
            {phase === "translating" ? (
              <Dots />
            ) : translated ? (
              <p key={translated} className="anim-fadein font-display font-bold leading-snug" style={{ color: "var(--blue-deep)" }}>
                {translated}
              </p>
            ) : (
              <p className="font-semibold" style={{ color: "var(--muted)" }}>
                La traduction apparaîtra ici, en grand.
              </p>
            )}
          </div>

          {translated && (
            <div className="flex items-center gap-1.5 mt-3 pt-3 flex-wrap" style={{ borderTop: "1px dashed var(--line)" }}>
              <button
                type="button"
                onClick={speakNow}
                className="tap flex items-center gap-1.5 px-3.5 h-11 rounded-xl font-extrabold text-sm"
                style={{
                  background: tts.speaking ? "var(--blue)" : "var(--blue-soft)",
                  color: tts.speaking ? "#FFF7EC" : "var(--blue-deep)",
                }}
              >
                <IconSpeaker className="w-5 h-5" />
                {tts.speaking ? "Arrêter" : "Écouter"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhase("speaking");
                  tts.speak(translated, toLang.tts, SPEED_RATE[settings.speed], () => setPhase("idle"));
                }}
                className="tap icon-btn"
                aria-label="Répéter la traduction"
                style={{ color: "var(--blue-deep)" }}
              >
                <IconRepeat className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => currentEntryId && onToggleFav(currentEntryId)}
                className="tap icon-btn"
                aria-label="Garder en favori"
                style={currentFav ? { color: "var(--saffron-deep)", borderColor: "var(--saffron)" } : {}}
              >
                <IconStar className="w-5 h-5" filled={currentFav} />
              </button>
              <span className="flex-1" />
              {!simple && (
                <>
                  <button
                    type="button"
                    className="tap icon-btn"
                    aria-label="Envoyer par WhatsApp"
                    style={{ color: "var(--green)" }}
                    onClick={() =>
                      window.open(
                        `https://wa.me/?text=${encodeURIComponent(`${original}\n${translated}`)}`,
                        "_blank",
                        "noopener",
                      )
                    }
                  >
                    <IconWhatsApp className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    className="tap icon-btn"
                    aria-label="Envoyer par SMS"
                    style={{ color: "var(--muted)" }}
                    onClick={() =>
                      window.open(`sms:?&body=${encodeURIComponent(`${original} — ${translated}`)}`, "_self")
                    }
                  >
                    <IconSms className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          )}
        </section>

        {/* ————— saisie manuelle ————— */}
        {!simple && (
          <form
            className="flex items-center gap-2 mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              const t = manual.trim();
              if (!t || phase === "translating" || phase === "listening") return;
              setManual("");
              commit(t);
            }}
          >
            <input
              ref={inputRef}
              value={manual}
              onChange={(e) => setManual(e.target.value)}
              placeholder={`…ou écrivez en ${fromLang.name.toLowerCase()}`}
              className="text-input flex-1 h-[3.4rem] px-4 text-lg font-semibold"
              aria-label="Écrire la phrase à traduire"
            />
            <button
              type="submit"
              aria-label="Traduire"
              className="tap w-[3.4rem] h-[3.4rem] rounded-[1.1rem] flex items-center justify-center text-[#FFF7EC] shrink-0"
              style={{ background: "var(--saffron)", boxShadow: "0 10px 20px -8px rgba(185,85,10,0.55)" }}
            >
              <IconSend className="w-6 h-6" />
            </button>
          </form>
        )}

        {/* ————— dernières traductions ————— */}
        {!simple && last10.length > 0 && (
          <section className="mt-5">
            <div className="flex items-center gap-2 mb-2 px-1">
              <span style={{ color: "var(--muted)" }}><IconClock className="w-4.5 h-4.5" /></span>
              <h2 className="font-display font-bold text-lg flex-1">Les 10 dernières</h2>
              <button
                type="button"
                className="tap text-sm font-extrabold underline underline-offset-4"
                style={{ color: "var(--blue-deep)" }}
                onClick={() => onNavigate("history")}
              >
                Tout voir
              </button>
            </div>
            <div className="space-y-2">
              {last10.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => restore(e)}
                  className="tap w-full card px-3.5 py-2.5 flex items-center gap-2.5 text-left"
                >
                  <Flag id={e.from} className="w-6 h-4" />
                  <span className="flex-1 truncate text-[0.95rem] font-bold" style={{ color: "var(--ink)" }}>
                    {e.original}
                  </span>
                  <span className="shrink-0" style={{ color: "var(--muted)" }}><IconSwapV className="w-4 h-4" /></span>
                  <Flag id={e.to} className="w-6 h-4" />
                  <span className="flex-1 truncate text-[0.95rem] font-bold" style={{ color: "var(--blue-deep)" }}>
                    {e.translated}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ————— toast ————— */}
      {toast && (
        <div key={toast.id} className="absolute top-4 inset-x-4 z-[70] anim-pop pointer-events-none">
          <div
            className="card px-4 py-3.5 flex items-start gap-3"
            style={{
              borderColor:
                toast.kind === "error" ? "var(--red)" : toast.kind === "success" ? "var(--green)" : "var(--gold)",
              boxShadow: "0 20px 44px -14px rgba(74,45,16,0.45)",
            }}
            role="status"
          >
            <span
              className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background:
                  toast.kind === "error"
                    ? "color-mix(in srgb, var(--red) 15%, transparent)"
                    : toast.kind === "success"
                      ? "color-mix(in srgb, var(--green) 15%, transparent)"
                      : "color-mix(in srgb, var(--gold) 18%, transparent)",
                color: toast.kind === "error" ? "var(--red)" : toast.kind === "success" ? "var(--green)" : "var(--saffron-deep)",
              }}
            >
              {toast.kind === "error" ? <IconClose className="w-4.5 h-4.5" /> : toast.kind === "success" ? <IconCheck className="w-4.5 h-4.5" /> : <IconSparkle className="w-4.5 h-4.5" />}
            </span>
            <p className="text-[0.98rem] font-bold leading-snug pt-1">{toast.msg}</p>
          </div>
        </div>
      )}

      {/* ————— phrasebook ————— */}
      {sheetOpen && (
        <div className="absolute inset-0 z-[60] flex flex-col justify-end" role="dialog" aria-modal="true" aria-label="Phrases utiles">
          <button
            type="button"
            className="absolute inset-0 anim-fadein"
            style={{ background: "rgba(30,20,10,0.45)" }}
            onClick={() => setSheetOpen(false)}
            aria-label="Fermer"
          />
          <div
            className="relative rounded-t-[2rem] flex flex-col max-h-[78%]"
            style={{ background: "var(--app)", animation: "sheetup 0.4s cubic-bezier(0.2,0.8,0.3,1) both" }}
          >
            <div className="px-5 pt-4 pb-2 flex items-center gap-3">
              <span className="w-12 h-1.5 rounded-full mx-auto absolute top-2.5 left-1/2 -translate-x-1/2" style={{ background: "var(--line)" }} />
              <h2 className="font-display font-bold text-xl pt-2 flex-1">Phrases toutes prêtes</h2>
              <button type="button" className="icon-btn tap" onClick={() => setSheetOpen(false)} aria-label="Fermer">
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 pb-2 flex gap-2 overflow-x-auto nice-scroll">
              {["Tout", ...PHRASE_CATS].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className="tap shrink-0 px-3.5 h-10 rounded-full font-display font-bold text-base"
                  style={{
                    background: cat === c ? "var(--saffron)" : "var(--card)",
                    color: cat === c ? "#FFF7EC" : "var(--muted)",
                    border: "1px solid var(--line)",
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto nice-scroll px-5 pb-6 space-y-2">
              {phrases.map((p) => (
                <button
                  key={p.fr}
                  type="button"
                  onClick={() => pickPhrase(p.fr, p.hi)}
                  className="tap w-full card px-4 py-3 text-left flex items-center gap-3"
                >
                  <span className="flex-1 min-w-0">
                    <span className="block font-display font-bold text-lg leading-tight">{p.fr}</span>
                    <span className="block text-lg leading-tight mt-0.5" style={{ color: "var(--blue-deep)" }}>
                      {p.hi}
                    </span>
                    <span className="block text-xs font-bold mt-0.5" style={{ color: "var(--muted)" }}>
                      {p.roman}
                    </span>
                  </span>
                  <span
                    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "var(--saffron-soft)", color: "var(--saffron-deep)" }}
                  >
                    <IconSpeaker className="w-5 h-5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
