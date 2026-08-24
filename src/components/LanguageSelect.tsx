import { useEffect, useRef, useState } from "react";
import { Flag, LANGUAGES } from "../data/languages";
import type { LangId } from "../types";
import { IconCheck, IconChevronDown } from "./Icons";

interface Props {
  label: string;
  value: LangId;
  onChange: (id: LangId) => void;
  exclude?: LangId;
}

export default function LanguageSelect({ label, value, onChange, exclude }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = LANGUAGES.find((l) => l.id === value)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <p className="text-sm font-bold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
        {label}
      </p>
      <button
        type="button"
        className="tap card mt-1.5 w-full flex items-center gap-3 px-4 py-3.5 text-left"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag id={selected.id} className="w-9 h-6" />
        <span className="flex-1 min-w-0">
          <span className="block font-display text-xl leading-tight">{selected.name}</span>
          <span className="block text-base" style={{ color: "var(--muted)" }}>
            {selected.native}
          </span>
        </span>
        <span
          className="transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        >
          <IconChevronDown className="w-5 h-5" />
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="anim-pop absolute z-40 left-0 right-0 mt-2 card overflow-hidden"
          style={{ boxShadow: "0 24px 48px -16px rgba(74,45,16,0.35)" }}
        >
          <ul className="nice-scroll max-h-64 overflow-y-auto p-1.5">
            {LANGUAGES.map((l) => {
              const taken = l.id === exclude;
              const active = l.id === value;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    disabled={taken}
                    onClick={() => {
                      onChange(l.id);
                      setOpen(false);
                    }}
                    className={`tap w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left ${
                      active ? "font-extrabold" : ""
                    }`}
                    style={{
                      background: active ? "var(--saffron-soft)" : "transparent",
                      opacity: taken ? 0.45 : 1,
                      cursor: taken ? "not-allowed" : "pointer",
                    }}
                  >
                    <Flag id={l.id} className="w-8 h-[1.35rem]" />
                    <span className="flex-1">
                      <span className="font-display text-lg leading-tight">{l.name}</span>
                      <span className="text-sm ml-2" style={{ color: "var(--muted)" }}>
                        {l.native}
                      </span>
                    </span>
                    {taken && (
                      <span className="text-xs font-bold" style={{ color: "var(--muted)" }}>
                        côté face
                      </span>
                    )}
                    {active && !taken && <IconCheck className="w-5 h-5" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
