import { useState } from "react";
import { GrandpaFace, PapaFace } from "../components/Avatars";
import { IconBack, IconKeyboard, IconSwapV } from "../components/Icons";
import LanguageSelect from "../components/LanguageSelect";
import type { Screen, Settings } from "../types";

export default function SetupScreen({
  settings,
  onChange,
  onNavigate,
}: {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onNavigate: (s: Screen) => void;
}) {
  const [flip, setFlip] = useState(0);
  const recSupported =
    typeof window !== "undefined" &&
    Boolean(
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition,
    );

  const swap = () => {
    setFlip((f) => f + 180);
    onChange({ langA: settings.langB, langB: settings.langA });
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto nice-scroll px-5 py-5">
      <div className="flex items-center gap-3">
        <button type="button" className="icon-btn tap" onClick={() => onNavigate("welcome")} aria-label="Retour">
          <IconBack className="w-6 h-6" />
        </button>
        <div>
          <h1 className="font-display font-bold text-[1.7rem] leading-none">Préparons la conversation</h1>
          <p className="text-[0.95rem] font-semibold mt-1" style={{ color: "var(--muted)" }}>
            Choisissez la langue de chacun
          </p>
        </div>
      </div>

      <div className="anim-stagger mt-6 space-y-3">
        <div className="card p-4">
          <div className="flex items-start gap-4">
            <GrandpaFace className="w-16 h-16 shrink-0 anim-wiggle" />
            <div className="flex-1 min-w-0">
              <LanguageSelect
                label="Grand-père parle…"
                value={settings.langA}
                onChange={(id) => onChange({ langA: id })}
                exclude={settings.langB}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center -my-1 relative z-10">
          <button
            type="button"
            onClick={swap}
            aria-label="Échanger les langues"
            className="tap w-14 h-14 rounded-full flex items-center justify-center text-[#FFF7EC]"
            style={{
              background: "var(--blue)",
              boxShadow: "0 10px 20px -8px rgba(23,57,111,0.55)",
              transform: `rotate(${flip}deg)`,
              transition: "transform 0.45s cubic-bezier(0.2,0.8,0.3,1)",
            }}
          >
            <IconSwapV className="w-6 h-6" />
          </button>
        </div>

        <div className="card p-4">
          <div className="flex items-start gap-4">
            <PapaFace className="w-16 h-16 shrink-0" />
            <div className="flex-1 min-w-0">
              <LanguageSelect
                label="Papa parle…"
                value={settings.langB}
                onChange={(id) => onChange({ langB: id })}
                exclude={settings.langA}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChange({ simple: !settings.simple })}
          className="tap card w-full p-4 flex items-center gap-4 text-left"
          aria-pressed={settings.simple}
        >
          <span
            className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-2xl"
            style={{ background: "var(--saffron-soft)", color: "var(--saffron-deep)" }}
          >
            Aa
          </span>
          <span className="flex-1">
            <span className="block font-display font-bold text-lg leading-tight">Mode simplifié</span>
            <span className="block text-[0.95rem] leading-snug" style={{ color: "var(--muted)" }}>
              Un seul gros bouton, un texte immense — pensé pour les aînés.
            </span>
          </span>
          <span className="switch" role="switch" aria-checked={settings.simple} />
        </button>

        {!recSupported && (
          <div className="card p-4 flex items-start gap-3" style={{ borderColor: "var(--gold)" }}>
            <span className="shrink-0 mt-0.5" style={{ color: "var(--saffron-deep)" }}>
              <IconKeyboard className="w-6 h-6" />
            </span>
            <p className="text-[0.95rem] font-semibold leading-snug" style={{ color: "var(--muted)" }}>
              Ce navigateur n'écoute pas la voix — pas de panique : vous pourrez{" "}
              <strong style={{ color: "var(--ink)" }}>écrire vos phrases</strong>, la traduction et la voix
              fonctionneront quand même.
            </p>
          </div>
        )}
      </div>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={() => onNavigate("conversation")}
          className="tap w-full h-[3.9rem] rounded-[1.3rem] font-display font-bold text-[1.35rem] text-[#FFF7EC]"
          style={{
            background: "linear-gradient(180deg, #F5923A, #E97817)",
            boxShadow: "0 14px 26px -10px rgba(185,85,10,0.55)",
          }}
        >
          C'est parti !
        </button>
      </div>
    </div>
  );
}
