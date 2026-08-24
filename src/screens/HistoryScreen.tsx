import { useMemo, useState } from "react";
import { GrandpaFace } from "../components/Avatars";
import { Flag, langById } from "../data/languages";
import {
  IconArrowDown,
  IconBack,
  IconHeart,
  IconPlay,
  IconTrash,
} from "../components/Icons";
import { useTTS } from "../hooks/useSpeech";
import type { HistoryEntry, Settings } from "../types";
import { SPEED_RATE } from "../types";

type Tab = "all" | "fav";

export default function HistoryScreen({
  history,
  settings,
  onBack,
  onToggleFav,
  onRemove,
  onClear,
}: {
  history: HistoryEntry[];
  settings: Settings;
  onBack: () => void;
  onToggleFav: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const [tab, setTab] = useState<Tab>("all");
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const tts = useTTS();

  const list = useMemo(
    () => (tab === "fav" ? history.filter((h) => h.fav) : history),
    [history, tab],
  );
  const favCount = history.filter((h) => h.fav).length;

  const fmtTime = (t: number) =>
    new Date(t).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="h-full flex flex-col">
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button type="button" className="icon-btn tap" onClick={onBack} aria-label="Retour à la conversation">
          <IconBack className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h1 className="font-display font-bold text-[1.6rem] leading-none">Historique</h1>
          <p className="text-sm font-semibold mt-1" style={{ color: "var(--muted)" }}>
            {history.length ? `${history.length} phrase${history.length > 1 ? "s" : ""} échangée${history.length > 1 ? "s" : ""}` : "Rien pour l'instant"}
          </p>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (confirmClear) {
                onClear();
                setConfirmClear(false);
              } else {
                setConfirmClear(true);
                setTimeout(() => setConfirmClear(false), 3000);
              }
            }}
            className="tap flex items-center gap-1.5 px-3 h-11 rounded-xl text-sm font-extrabold"
            style={{
              background: confirmClear ? "var(--red)" : "var(--card)",
              color: confirmClear ? "#FFF7EC" : "var(--red)",
              border: "1px solid var(--line)",
            }}
          >
            <IconTrash className="w-4.5 h-4.5" />
            {confirmClear ? "Sûr ?" : "Tout effacer"}
          </button>
        )}
      </div>

      <div className="px-5 pb-2 flex gap-2">
        {(
          [
            ["all", "Tout"],
            ["fav", `Cœurs (${favCount})`],
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className="tap px-4 h-10 rounded-full font-display font-bold text-base"
            style={{
              background: tab === t ? "var(--ink)" : "var(--card)",
              color: tab === t ? "var(--app)" : "var(--muted)",
              border: "1px solid var(--line)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto nice-scroll px-5 pb-6 space-y-3">
        {list.length === 0 && (
          <div className="card anim-pop mt-8 px-6 py-10 text-center">
            <GrandpaFace className="w-20 h-20 mx-auto opacity-90" />
            <p className="font-display font-bold text-xl mt-4">
              {tab === "fav" ? "Aucun coup de cœur pour l'instant" : "Aucune phrase échangée"}
            </p>
            <p className="text-base font-semibold mt-1" style={{ color: "var(--muted)" }}>
              {tab === "fav"
                ? "Touchez l'étoile sur une traduction pour la garder ici."
                : "Les traductions de vos conversations s'afficheront ici."}
            </p>
          </div>
        )}

        {list.map((e, i) => {
          const from = langById(e.from);
          const to = langById(e.to);
          return (
            <article
              key={e.id}
              className="card p-4 anim-rise"
              style={{ animationDelay: `${Math.min(i, 8) * 0.04}s` }}
            >
              <div className="flex items-start gap-3">
                <Flag id={e.from} className="w-7 h-5 mt-1" />
                <p
                  className="flex-1 font-semibold text-lg leading-snug"
                  dir={from.rtl ? "rtl" : "ltr"}
                >
                  {e.original}
                </p>
              </div>
              <div className="flex items-center gap-2 my-2 pl-1" style={{ color: "var(--muted)" }}>
                <IconArrowDown className="w-4 h-4" />
                <span className="text-xs font-extrabold uppercase tracking-wide">{fmtTime(e.at)}</span>
              </div>
              <div className="flex items-start gap-3">
                <Flag id={e.to} className="w-7 h-5 mt-1" />
                <p
                  className="flex-1 font-display font-bold text-xl leading-snug"
                  dir={to.rtl ? "rtl" : "ltr"}
                  style={{ color: "var(--blue-deep)" }}
                >
                  {e.translated}
                </p>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3" style={{ borderTop: "1px dashed var(--line)" }}>
                <button
                  type="button"
                  className="tap flex items-center gap-1.5 px-3 h-10 rounded-xl text-sm font-extrabold"
                  style={{ background: "var(--blue-soft)", color: "var(--blue-deep)" }}
                  onClick={() => tts.speak(e.translated, to.tts, SPEED_RATE[settings.speed])}
                >
                  <IconPlay className="w-4 h-4" /> Écouter
                </button>
                <span className="flex-1" />
                <button
                  type="button"
                  aria-label="Garder en favori"
                  className="tap icon-btn"
                  style={e.fav ? { color: "var(--saffron-deep)", borderColor: "var(--saffron)" } : {}}
                  onClick={() => onToggleFav(e.id)}
                >
                  <IconHeart className="w-5 h-5" filled={e.fav} />
                </button>
                <button
                  type="button"
                  aria-label="Supprimer"
                  className="tap icon-btn"
                  style={
                    confirmId === e.id
                      ? { background: "var(--red)", color: "#FFF7EC", borderColor: "var(--red)" }
                      : { color: "var(--muted)" }
                  }
                  onClick={() => {
                    if (confirmId === e.id) {
                      onRemove(e.id);
                      setConfirmId(null);
                    } else {
                      setConfirmId(e.id);
                      setTimeout(() => setConfirmId(null), 2500);
                    }
                  }}
                >
                  <IconTrash className="w-5 h-5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
