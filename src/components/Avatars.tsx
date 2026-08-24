/* Papis dessinés à la main en SVG — aucun emoji. */

export function GrandpaFace({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {/* oreilles */}
      <circle cx="19" cy="55" r="6" fill="#F3BE93" />
      <circle cx="81" cy="55" r="6" fill="#F3BE93" />
      {/* visage */}
      <circle cx="50" cy="52" r="31" fill="#F6C79E" />
      {/* cheveux blancs */}
      <path
        d="M19 46 Q22 14 50 13 Q78 14 81 46 Q74 26 62 23 Q68 30 66 34 Q58 24 42 25 Q28 27 24 38 Q20 41 19 46 Z"
        fill="#F2EEE3"
      />
      <path d="M17 48 q-3 8 2 12 l3-2 q-4-5-2-10 Z" fill="#F2EEE3" />
      <path d="M83 48 q3 8-2 12 l-3-2 q4-5 2-10 Z" fill="#F2EEE3" />
      {/* sourcils broussailleux */}
      <path d="M28 41 q7-5 15-2" stroke="#E7E1D2" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M57 39 q8-3 15 2" stroke="#E7E1D2" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* lunettes rondes */}
      <circle cx="36" cy="51" r="11" fill="rgba(36,86,166,0.12)" stroke="#3A2A1E" strokeWidth="3" />
      <circle cx="64" cy="51" r="11" fill="rgba(36,86,166,0.12)" stroke="#3A2A1E" strokeWidth="3" />
      <path d="M47 51h6" stroke="#3A2A1E" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 49l-6-2M75 49l6-2" stroke="#3A2A1E" strokeWidth="3" strokeLinecap="round" />
      {/* yeux */}
      <circle cx="36" cy="52" r="2.7" fill="#33241A" />
      <circle cx="64" cy="52" r="2.7" fill="#33241A" />
      <circle cx="37" cy="51" r="0.9" fill="#fff" />
      <circle cx="65" cy="51" r="0.9" fill="#fff" />
      {/* nez */}
      <path d="M50 55 q4 7-1.5 10" stroke="#D89A6B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* joues */}
      <circle cx="29" cy="63" r="4.5" fill="#EFA583" opacity="0.55" />
      <circle cx="71" cy="63" r="4.5" fill="#EFA583" opacity="0.55" />
      {/* barbe */}
      <path
        d="M24 60 C24 82 35 91 50 91 C65 91 76 82 76 60 C75 75 66 82 50 82 C34 82 25 75 24 60 Z"
        fill="#F2EEE3"
      />
      {/* moustache */}
      <path
        d="M50 67 q-6-5-12-1 q4 5 12 3 q8 2 12-3 q-6-4-12 1 Z"
        fill="#F2EEE3"
        stroke="#DDD5C2"
        strokeWidth="1"
      />
      {/* sourire */}
      <path d="M44 73 q6 5 12 0" stroke="#A15B33" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PapaFace({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="19" cy="55" r="6" fill="#E5AE82" />
      <circle cx="81" cy="55" r="6" fill="#E5AE82" />
      <circle cx="50" cy="52" r="31" fill="#EDB98C" />
      {/* béret bleu */}
      <path
        d="M21 36 Q24 10 52 10 Q80 12 79 34 Q66 22 49 22 Q30 23 21 36 Z"
        fill="#2456A6"
      />
      <path d="M52 8 q4-2 6 2" stroke="#2456A6" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M21 36 Q50 26 79 34" stroke="#1B3F7C" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* sourcils */}
      <path d="M30 43 q6-4 13-2" stroke="#3B2D22" strokeWidth="4.4" strokeLinecap="round" fill="none" />
      <path d="M57 41 q7-2 13 2" stroke="#3B2D22" strokeWidth="4.4" strokeLinecap="round" fill="none" />
      {/* yeux */}
      <circle cx="36" cy="52" r="2.8" fill="#33241A" />
      <circle cx="64" cy="52" r="2.8" fill="#33241A" />
      <circle cx="37" cy="51" r="0.9" fill="#fff" />
      <circle cx="65" cy="51" r="0.9" fill="#fff" />
      {/* nez */}
      <path d="M50 55 q4 7-1.5 10" stroke="#C98B5E" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* joues */}
      <circle cx="29" cy="63" r="4.5" fill="#E29A72" opacity="0.5" />
      <circle cx="71" cy="63" r="4.5" fill="#E29A72" opacity="0.5" />
      {/* moustache */}
      <path
        d="M50 66 q-7-5-13-1 q5 6 13 3.4 q8 2.6 13-3.4 q-6-4-13 1 Z"
        fill="#3B2D22"
      />
      {/* sourire */}
      <path d="M44 74 q6 5 12 0" stroke="#8F4E2B" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* col de chemise */}
      <path d="M32 84 l10-6 8 5 8-5 10 6 q-18 8-36 0 Z" fill="#2456A6" />
    </svg>
  );
}

export function LogoMark({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <linearGradient id="gpt-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59B3E" />
          <stop offset="100%" stopColor="#E97817" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="62" r="52" fill="url(#gpt-logo)" />
      <circle cx="60" cy="62" r="52" fill="none" stroke="#B45307" strokeWidth="2.5" opacity="0.5" />
      <g transform="translate(14,14) scale(0.92)">
        <GrandpaFace className="w-full h-full" />
      </g>
      {/* bulle de dialogue */}
      <g>
        <path d="M92 14 a14 14 0 0 1 14 14 a14 14 0 0 1-14 14 l-2 0 l-4 6 -1-6 a14 14 0 0 1-7-14 a14 14 0 0 1 14-14z" fill="#fff" stroke="#E97817" strokeWidth="2.5" />
        <path d="M85 25h8M85 25l3-3M85 25l3 3" stroke="#2456A6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M99 31h-8M99 31l-3-3M99 31l-3 3" stroke="#E97817" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

export function SpeakerAvatar({ slot, className }: { slot: 0 | 1; className?: string }) {
  return slot === 0 ? <GrandpaFace className={className} /> : <PapaFace className={className} />;
}
