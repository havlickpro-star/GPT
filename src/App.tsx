import { useCallback, useEffect, useState } from "react";
import Background from "./components/Background";
import ConversationScreen from "./screens/ConversationScreen";
import HistoryScreen from "./screens/HistoryScreen";
import SettingsScreen from "./screens/SettingsScreen";
import SetupScreen from "./screens/SetupScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import type { HistoryEntry, LangId, Screen, Settings } from "./types";

const KEY_SETTINGS = "gpt-settings-v1";
const KEY_HISTORY = "gpt-history-v1";

const DEFAULT_SETTINGS: Settings = {
  langA: "hi",
  langB: "fr",
  simple: false,
  speed: "normal",
  dark: false,
  autoSpeak: true,
  hasVisited: false,
};

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY_SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(KEY_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function uid(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    /* ignore */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);
  const [screen, setScreen] = useState<Screen>("welcome");

  useEffect(() => {
    try {
      localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
    } catch {
      /* stockage plein ou indisponible */
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY_HISTORY, JSON.stringify(history));
    } catch {
      /* ignore */
    }
  }, [history]);

  const patch = useCallback((p: Partial<Settings>) => {
    setSettings((s) => ({ ...s, ...p }));
  }, []);

  const go = useCallback(
    (s: Screen) => {
      if (s === "conversation") patch({ hasVisited: true });
      setScreen(s);
    },
    [patch],
  );

  const addEntry = useCallback(
    (d: { from: LangId; to: LangId; original: string; translated: string }): HistoryEntry => {
      const entry: HistoryEntry = { ...d, id: uid(), at: Date.now(), fav: false };
      setHistory((h) => [entry, ...h].slice(0, 100));
      return entry;
    },
    [],
  );

  const toggleFav = useCallback((id: string) => {
    setHistory((h) => h.map((e) => (e.id === id ? { ...e, fav: !e.fav } : e)));
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((h) => h.filter((e) => e.id !== id));
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const returning = settings.hasVisited || history.length > 0;

  return (
    <div className="min-h-dvh relative" style={{ fontFamily: "'Nunito', 'Noto Sans Devanagari', sans-serif" }}>
      <Background />

      <div className="relative z-10 min-h-dvh flex flex-col items-center justify-center sm:py-5">
        {/* ————— cadre téléphone sur grand écran, plein écran sur mobile ————— */}
        <div
          className={`${settings.dark ? "dark" : ""} w-full sm:w-[420px] h-dvh sm:h-[min(870px,93dvh)] sm:rounded-[2.7rem] sm:border-[10px] sm:border-[#2e241c] overflow-hidden relative sm:shadow-[0_50px_90px_-30px_rgba(60,35,10,0.55)]`}
          style={{ background: "var(--app)", color: "var(--ink)", colorScheme: settings.dark ? "dark" : "light" }}
        >
          <div
            className="hidden sm:block absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-[1.4rem] rounded-full z-[80]"
            style={{ background: "#2e241c" }}
            aria-hidden
          />
          <div key={screen} className="h-full anim-fadein">
            {screen === "welcome" && <WelcomeScreen returning={returning} onNavigate={go} />}
            {screen === "setup" && <SetupScreen settings={settings} onChange={patch} onNavigate={go} />}
            {screen === "conversation" && (
              <ConversationScreen
                settings={settings}
                onChange={patch}
                history={history}
                addEntry={addEntry}
                onToggleFav={toggleFav}
                onNavigate={go}
              />
            )}
            {screen === "history" && (
              <HistoryScreen
                history={history}
                settings={settings}
                onBack={() => go("conversation")}
                onToggleFav={toggleFav}
                onRemove={removeEntry}
                onClear={clearHistory}
              />
            )}
            {screen === "settings" && (
              <SettingsScreen
                settings={settings}
                onChange={patch}
                onBack={() => go("conversation")}
                onClearHistory={clearHistory}
                historyCount={history.length}
                onNavigate={go}
              />
            )}
          </div>
        </div>

        <p className="hidden sm:block mt-4 text-sm font-bold tracking-wide" style={{ color: "#9a7448" }}>
          GrandPa Translate · la voix plutôt que la saisie · pensée pour les familles
        </p>
      </div>
    </div>
  );
}
