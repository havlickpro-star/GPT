/* Fond ambiant : dégradé safran → bleu, mandalas qui tournent lentement,
   particules flottantes, silhouettes Tour Eiffel & Taj Mahal. */

function Mandala({ className, color }: { className: string; color: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <g stroke={color} fill="none">
        {petals.map((r) => (
          <ellipse key={r} cx="200" cy="122" rx="16" ry="52" strokeWidth="1.4" transform={`rotate(${r} 200 200)`} />
        ))}
        {petals.map((r) => (
          <ellipse key={`i${r}`} cx="200" cy="152" rx="9" ry="30" strokeWidth="1.1" transform={`rotate(${r + 11.25} 200 200)`} />
        ))}
        <circle cx="200" cy="200" r="178" strokeWidth="1.4" />
        <circle cx="200" cy="200" r="150" strokeWidth="1" />
        <circle cx="200" cy="200" r="96" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="46" strokeWidth="1.2" />
        {petals.map((r) => (
          <circle key={`d${r}`} cx="200" cy="24" r="3.2" fill={color} stroke="none" transform={`rotate(${r + 11.25} 200 200)`} />
        ))}
      </g>
    </svg>
  );
}

function Monuments() {
  return (
    <svg
      viewBox="0 0 1200 150"
      preserveAspectRatio="xMidYMax slice"
      className="absolute bottom-0 left-0 w-full h-[130px] sm:h-[160px]"
      aria-hidden
    >
      <g fill="currentColor">
        {/* Tour Eiffel */}
        <rect x="118" y="0" width="4" height="12" />
        <path d="M112 12h16l4 30h-24z" />
        <rect x="104" y="42" width="32" height="5" rx="2" />
        <path d="M106 47h28l8 42h-44z" />
        <rect x="92" y="89" width="56" height="5" rx="2" />
        <path d="M94 94h52c5 20 13 38 26 56h-22c-9-16-19-25-30-25s-21 9-30 25H68c13-18 21-36 26-56z" />
        {/* Taj Mahal */}
        <rect x="906" y="126" width="216" height="16" rx="3" />
        <rect x="926" y="92" width="176" height="36" rx="3" />
        <path d="M1014 34c20 14 30 32 30 58h-60c0-26 10-44 30-58z" />
        <rect x="1012" y="20" width="4" height="14" />
        <circle cx="1014" cy="18" r="3.5" />
        <path d="M948 74c8 6 12 13 12 22h-24c0-9 4-16 12-22z" />
        <path d="M1080 74c8 6 12 13 12 22h-24c0-9 4-16 12-22z" />
        <rect x="906" y="60" width="8" height="66" rx="3" />
        <circle cx="910" cy="56" r="6" />
        <rect x="1114" y="60" width="8" height="66" rx="3" />
        <circle cx="1118" cy="56" r="6" />
        <rect x="1002" y="104" width="24" height="24" rx="10" />
        {/* arbres */}
        <circle cx="260" cy="126" r="16" />
        <rect x="257" y="132" width="6" height="12" />
        <circle cx="830" cy="128" r="13" />
        <rect x="827" y="134" width="6" height="10" />
      </g>
    </svg>
  );
}

const PARTICLES = [
  { l: "8%", t: "18%", s: 10, c: "var(--saffron)", d: "0s" },
  { l: "16%", t: "70%", s: 7, c: "var(--gold)", d: "0.8s" },
  { l: "30%", t: "34%", s: 6, c: "var(--blue)", d: "1.6s" },
  { l: "58%", t: "12%", s: 8, c: "var(--gold)", d: "0.4s" },
  { l: "72%", t: "42%", s: 6, c: "var(--saffron)", d: "2.2s" },
  { l: "86%", t: "22%", s: 11, c: "var(--blue)", d: "1.1s" },
  { l: "90%", t: "64%", s: 7, c: "var(--saffron)", d: "2.8s" },
  { l: "44%", t: "84%", s: 9, c: "var(--gold)", d: "1.9s" },
  { l: "6%", t: "46%", s: 6, c: "var(--blue)", d: "3.2s" },
];

export default function Background() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{
        background:
          "linear-gradient(165deg, #FFE3BF 0%, #FFF3E2 30%, #FDF6EC 48%, #EAF1FB 74%, #D9E7FA 100%)",
      }}
      aria-hidden
    >
      {/* halos doux */}
      <div
        className="absolute -top-32 -left-32 w-[34rem] h-[34rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(233,120,23,0.28), transparent 65%)" }}
      />
      <div
        className="absolute -bottom-40 -right-32 w-[38rem] h-[38rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(36,86,166,0.24), transparent 65%)" }}
      />

      {/* mandalas */}
      <Mandala className="absolute -top-28 -right-28 w-[34rem] h-[34rem] opacity-[0.13] anim-spin-slow" color="#2456A6" />
      <Mandala className="absolute -bottom-36 -left-36 w-[30rem] h-[30rem] opacity-[0.11] anim-spin-slower" color="#C25E0A" />

      {/* particules */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full anim-floaty"
          style={{
            left: p.l,
            top: p.t,
            width: p.s,
            height: p.s,
            background: p.c,
            opacity: 0.4,
            animationDelay: p.d,
            animationDuration: `${4.5 + (i % 4)}s`,
          }}
        />
      ))}

      {/* monuments */}
      <div className="absolute inset-x-0 bottom-0 text-[#2E241C] opacity-[0.07]">
        <Monuments />
      </div>
    </div>
  );
}
