import { useState } from "react";
import { GrandpaFace, PapaFace } from "../components/Avatars";
import {
  IconBack,
  IconHeart,
  IconMoon,
  IconRepeat,
  IconSparkle,
  IconSun,
  IconSwapV,
  IconTrash,
} from "../components/Icons";
import LanguageSelect from "../components/LanguageSelect";
import type { Screen, Settings, Speed } from "../types";
import { SPEED_LABEL } from "../types";

function Toggle({
  checked,
  onChange,
  title,
  desc,
  icon,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="tap w-full flex items-center gap-4 py-3.5 text-left"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span
        className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ background: "var(--card2)", color: "var(--saffron-deep)" }}
      >
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-display font-bold text-lg leading-tight">{title}</span>
        <span className="block text-[0.95rem] leading-snug" style={{ color: "var(--muted)" }}>
          {desc}
        </span>
      </span>
      <span className="switch" role="switch" aria-checked={checked} />
    </button>
  );
}

export default function SettingsScreen({
  settings,
  onChange,
  onBack,
  onClearHistory,
  historyCount,
  onNavigate,
}: {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onBack: () => void;
  onClearHistory: () => void;
  historyCount: number;
  onNavigate: (s: Screen) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const speeds: Speed[] = ["slow", "normal", "fast"];

  return (
    <div className="h-full flex flex-col overflow-y-auto nice-scroll px-5 py-5">
      <div className="flex items-center gap-3">
        <button type="button" className="icon-btn tap" onClick={onBack} aria-label="Retour">
          <IconBack className="w-6 h-6" />
        </button>
        <div>
          <h1 className="font-display font-bold text-[1.6rem] leading-none">Réglages</h1>
          <p className="text-sm font-semibold mt-1" style={{ color: "var(--muted)" }}>
            Réglez l'app à votre main
          </p>
        </div>
      </div>

      <div className="anim-stagger mt-6 space-y-4">
        {/* Langues */}
        <section className="card p-4">
          <h2 className="font-display font-bold text-lg mb-3">Langues de la conversation</h2>
          <div className="flex items-start gap-3">
            <GrandpaFace className="w-12 h-12 shrink-0" />
            <div className="flex-1 min-w-0">
              <LanguageSelect
                label="Grand-père"
                value={settings.langA}
                onChange={(id) => onChange({ langA: id })}
                exclude={settings.langB}
              />
            </div>
          </div>
          <div className="flex justify-center -my-1.5 relative z-10">
            <button
              type="button"
              aria-label="Échanger les langues"
              onClick={() => onChange({ langA: settings.langB, langB: settings.langA })}
              className="tap w-11 h-11 rounded-full flex items-center justify-center text-[#FFF7EC]"
              style={{ background: "var(--blue)", boxShadow: "0 8px 16px -6px rgba(23,57,111,0.5)" }}
            >
              <IconSwapV className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-start gap-3">
            <PapaFace className="w-12 h-12 shrink-0" />
            <div className="flex-1 min-w-0">
              <LanguageSelect
                label="Papa"
                value={settings.langB}
                onChange={(id) => onChange({ langB: id })}
                exclude={settings.langA}
              />
            </div>
          </div>
        </section>

        {/* Lecture */}
        <section className="card p-4">
          <h2 className="font-display font-bold text-lg mb-1">Lecture à voix haute</h2>
          <p className="text-[0.95rem] font-semibold mb-3" style={{ color: "var(--muted)" }}>
            Vitesse de la voix qui lit les traductions
          </p>
          <div
            className="grid grid-cols-3 gap-1 p-1 rounded-2xl"
            style={{ background: "var(--card2)" }}
            role="radiogroup"
            aria-label="Vitesse de lecture"
          >
            {speeds.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={settings.speed === s}
                onClick={() => onChange({ speed: s })}
                className="tap h-12 rounded-xl font-display font-bold text-lg"
                style={{
                  background: settings.speed === s ? "var(--card)" : "transparent",
                  color: settings.speed === s ? "var(--saffron-deep)" : "var(--muted)",
                  boxShadow: settings.speed === s ? "0 4px 12px -6px rgba(74,45,16,0.4)" : "none",
                }}
              >
                {SPEED_LABEL[s]}
              </button>
            ))}
          </div>
          <div className="mt-2">
            <Toggle
              checked={settings.autoSpeak}
              onChange={(v) => onChange({ autoSpeak: v })}
              title="Lecture automatique"
              desc="La traduction est lue dès qu'elle est prête"
              icon={<IconRepeat className="w-5 h-5" />}
            />
          </div>
        </section>

        {/* Affichage */}
        <section className="card px-4 py-1 divide-y divide-[var(--line)]">
          <Toggle
            checked={settings.simple}
            onChange={(v) => onChange({ simple: v })}
            title="Mode simplifié"
            desc="Un seul gros bouton, texte immense, pas d'historique"
            icon={<IconSparkle className="w-5 h-5" />}
          />
          <div style={{ borderColor: "var(--line)" }}>
            <Toggle
              checked={settings.dark}
              onChange={(v) => onChange({ dark: v })}
              title={settings.dark ? "Thème sombre" : "Thème clair"}
              desc="Repose les yeux le soir"
              icon={settings.dark ? <IconMoon className="w-5 h-5" /> : <IconSun className="w-5 h-5" />}
            />
          </div>
        </section>

        {/* Données */}
        <section className="card p-4">
          <h2 className="font-display font-bold text-lg mb-3">Données</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="tap flex items-center gap-2 px-4 h-12 rounded-xl font-bold"
              style={{
                background: confirm ? "var(--red)" : "var(--card2)",
                color: confirm ? "#FFF7EC" : "var(--red)",
              }}
              onClick={() => {
                if (confirm) {
                  onClearHistory();
                  setConfirm(false);
                } else {
                  setConfirm(true);
                  setTimeout(() => setConfirm(false), 3000);
                }
              }}
            >
              <IconTrash className="w-5 h-5" />
              {confirm ? "Confirmer l'effacement ?" : "Effacer l'historique"}
            </button>
            <span className="text-sm font-bold" style={{ color: "var(--muted)" }}>
              {historyCount} phrase{historyCount > 1 ? "s" : ""} ·{" "}
              <IconHeart className="w-4 h-4 inline" filled /> garde vos favoris
            </span>
          </div>
        </section>

        <section className="text-center pb-2">
          <p className="text-sm font-bold" style={{ color: "var(--muted)" }}>
            GrandPa Translate 1.0 — fait avec soin pour les familles
          </p>
          <p className="text-xs font-semibold mt-1" style={{ color: "var(--muted)", opacity: 0.8 }}>
            Reconnaissance vocale du navigateur · traduction MyMemory · dictionnaire de secours hors-ligne
          </p>
          <button
            type="button"
            className="tap mt-3 font-display font-bold text-lg underline underline-offset-4"
            style={{ color: "var(--blue-deep)" }}
            onClick={() => onNavigate("welcome")}
          >
            Revoir la petite visite
          </button>
        </section>
      </div>
    </div>
  );
}
