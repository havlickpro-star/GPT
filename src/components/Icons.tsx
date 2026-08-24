interface IconProps {
  className?: string;
}

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconMic = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

export const IconGear = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.8l1.2 2.6 2.8-.7 1 2.7 2.8.6-.6 2.8 2 2-2 2 .6 2.8-2.8.6-1 2.7-2.8-.7L12 21.2l-1.2-2.6-2.8.7-1-2.7-2.8-.6.6-2.8-2-2 2-2-.6-2.8 2.8-.6 1-2.7 2.8.7z" />
  </svg>
);

export const IconClock = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2.2" />
  </svg>
);

export const IconSwapV = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M8 4v13M8 17l-3-3M8 17l3-3" />
    <path d="M16 20V7M16 7l-3 3M16 7l3 3" />
  </svg>
);

export const IconSpeaker = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor" stroke="none" />
    <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
  </svg>
);

export const IconRepeat = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M17 3.5l3 3-3 3M20 6.5H8a4 4 0 0 0-4 4v1M7 20.5l-3-3 3-3M4 17.5h12a4 4 0 0 0 4-4v-1" />
  </svg>
);

export const IconStar = ({ className = "w-6 h-6", filled = false }: IconProps & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path
      d="M12 3.4l2.7 5.5 6 .9-4.4 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.3 9.8l6-.9z"
      fill={filled ? "currentColor" : "none"}
    />
  </svg>
);

export const IconTrash = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4 7h16M9.5 7V4.8A1 1 0 0 1 10.5 4h3a1 1 0 0 1 1 .8V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
  </svg>
);

export const IconBack = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M14.5 5.5L8 12l6.5 6.5" />
  </svg>
);

export const IconCheck = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4.5 12.5l5 5L19.5 7" />
  </svg>
);

export const IconPlay = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconClose = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconSend = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4 11.5L20 4l-4.5 16-4-6.5zM11.5 13.5L20 4" />
  </svg>
);

export const IconKeyboard = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <rect x="3" y="6.5" width="18" height="11" rx="2" />
    <path d="M6.5 10h1M9.75 10h1M13 10h1M16.25 10h1M6.5 13.8h1M16.25 13.8h1M9.5 13.8h5" />
  </svg>
);

export const IconWhatsApp = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" />
    <path d="M9 8.8c-.3 2.5 3.7 6.5 6.2 6.2l.8-1.5-2-1.2-.9.7c-1-.4-1.9-1.3-2.3-2.3l.7-.9-1.2-2z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconSms = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4 5.5h16v11H9l-5 4z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </svg>
);

export const IconSun = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
  </svg>
);

export const IconMoon = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);

export const IconSparkle = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z" fill="currentColor" stroke="none" />
    <path d="M19 3.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconChevronDown = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M6 9.5l6 6 6-6" />
  </svg>
);

export const IconBook = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21zM4 5.5V21M20 18.5v2.5H6.5" />
    <path d="M9 8h7M9 11.5h5" />
  </svg>
);

export const IconArrowDown = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M12 4.5v15M12 19.5l-5.5-5.5M12 19.5l5.5-5.5" />
  </svg>
);

export const IconHeart = ({ className = "w-6 h-6", filled = false }: IconProps & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path
      d="M12 20s-7.5-4.6-9.3-9.4C1.5 7.3 3.6 4.5 6.6 4.5c2 0 3.6 1.1 4.4 2.7l1 1.6 1-1.6c.8-1.6 2.4-2.7 4.4-2.7 3 0 5.1 2.8 3.9 6.1C19.5 15.4 12 20 12 20z"
      fill={filled ? "currentColor" : "none"}
    />
  </svg>
);

export const IconTurtle = ({ className = "w-6 h-6" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...S} aria-hidden>
    <path d="M7 13.5a5.5 4.5 0 0 1 11 0v1H7z" />
    <path d="M9.5 10.5v4M12 9.5v5M14.5 10.5v4M18 13.5h1.8a1.6 1.6 0 1 0-3-1.3M7 14.5l-1.5 2.5M17.5 14.5l1.5 2.5M10 17.5l-.5 1.5M14.5 17.5l.5 1.5" />
  </svg>
);
