import { LogoMark } from "../components/Avatars";
import { IconMic, IconSparkle, IconSpeaker } from "../components/Icons";
import type { Screen } from "../types";

const STEPS = [
  {
    icon: IconMic,
    tint: "var(--saffron-soft)",
    fg: "var(--saffron-deep)",
    title: "Appuyez, parlez",
    desc: "Grand-père parle en hindi — l'application écoute.",
  },
  {
    icon: IconSparkle,
    tint: "var(--blue-soft)",
    fg: "var(--blue-deep)",
    title: "La traduction s'écrit aussitôt",
    desc: "En français, en grand, sans rien taper.",
  },
  {
    icon: IconSpeaker,
    tint: "var(--saffron-soft)",
    fg: "var(--saffron-deep)",
    title: "Écoutez, puis répondez",
    desc: "La phrase est lue à voix haute… et c'est à Papa de parler.",
  },
];

export default function WelcomeScreen({
  returning,
  onNavigate,
}: {
  returning: boolean;
  onNavigate: (s: Screen) => void;
}) {
  return (
    <div className="h-full flex flex-col overflow-y-auto nice-scroll">
      <div className="flex-1 flex flex-col items-center justify-center px-7 py-8 text-center">
        <div className="anim-pop">
          <LogoMark className="w-28 h-28 anim-breathe drop-shadow-[0_18px_28px_rgba(185,85,10,0.35)]" />
        </div>

        <h1
          className="anim-rise font-display font-bold text-[2.6rem] leading-none mt-5"
          style={{ animationDelay: "0.08s" }}
        >
          GrandPa{" "}
          <span style={{ color: "var(--blue)" }}>Translate</span>
        </h1>
        <p
          className="anim-rise text-lg mt-2 max-w-[19rem] font-semibold"
          style={{ color: "var(--muted)", animationDelay: "0.16s" }}
        >
          Deux langues, deux générations, une seule conversation.
        </p>

        <div className="anim-stagger w-full max-w-sm mt-8 space-y-3 text-left">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card flex items-center gap-4 px-4 py-3.5">
              <span
                className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: s.tint, color: s.fg }}
              >
                <s.icon className="w-6 h-6" />
              </span>
              <div className="flex-1">
                <p className="font-display font-bold text-lg leading-tight">
                  <span style={{ color: "var(--saffron-deep)" }}>{i + 1}.</span> {s.title}
                </p>
                <p className="text-[0.95rem] leading-snug" style={{ color: "var(--muted)" }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-7 pb-8 pt-2 space-y-3">
        <button
          type="button"
          onClick={() => onNavigate(returning ? "conversation" : "setup")}
          className="tap anim-rise w-full h-[3.9rem] rounded-[1.3rem] font-display font-bold text-[1.35rem] text-[#FFF7EC]"
          style={{
            background: "linear-gradient(180deg, #F5923A, #E97817)",
            boxShadow: "0 14px 26px -10px rgba(185,85,10,0.55)",
            animationDelay: "0.3s",
          }}
        >
          {returning ? "Reprendre la conversation" : "Commencer"}
        </button>
        {returning && (
          <button
            type="button"
            onClick={() => onNavigate("setup")}
            className="tap anim-rise w-full h-[3.4rem] rounded-[1.3rem] font-display font-bold text-lg card"
            style={{ color: "var(--blue-deep)", animationDelay: "0.38s" }}
          >
            Reconfigurer les langues
          </button>
        )}
        <p
          className="anim-rise text-center text-sm font-semibold"
          style={{ color: "var(--muted)", animationDelay: "0.45s" }}
        >
          Micro et haut-parleur recommandés · हिन्दी ⇄ Français
        </p>
      </div>
    </div>
  );
}
