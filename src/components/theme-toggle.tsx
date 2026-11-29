"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { themeStorageKey } from "@/lib/theme";
import {
  createChimeMotion,
  pullChime,
  stepChime,
  type ChimeMotion,
} from "@/lib/chime-motion";

type Theme = "light" | "dark";
// BlogShell remounts between routes. Keep an explicit choice for this browsing
// session even when localStorage is unavailable.
let chosenInSession = false;

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

function applyTheme(next: Theme, setTheme: (theme: Theme) => void) {
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  setTheme(next);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [pulls, setPulls] = useState(0);
  const chime = useRef<SVGSVGElement>(null);
  const cordRef = useRef<HTMLSpanElement>(null);
  const bellRef = useRef<HTMLSpanElement>(null);
  const motion = useRef<ChimeMotion>(createChimeMotion());
  const chosen = useRef(chosenInSession);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    function tick(now: number) {
      const state = motion.current;
      stepChime(state, (now - last) / 1000);
      last = now;
      if (cordRef.current)
        cordRef.current.style.transform = `rotate(${state.cord}rad)`;
      if (bellRef.current)
        bellRef.current.style.transform = `rotate(${state.bell}rad)`;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    function apply(next: Theme) {
      applyTheme(next, setTheme);
    }
    setTheme(
      document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    );
    try {
      const stored = localStorage.getItem(themeStorageKey);
      chosen.current =
        chosenInSession || stored === "light" || stored === "dark";
    } catch {
      // Storage is optional; the switch still works for this page session.
    }
    function onSystemChange() {
      if (!chosen.current) apply(media.matches ? "dark" : "light");
    }
    function onStorage(event: StorageEvent) {
      if (event.key !== themeStorageKey && event.key !== null) return;
      const value = event.key === null ? null : event.newValue;
      chosen.current = value === "light" || value === "dark";
      chosenInSession = chosen.current;
      apply(
        value === "light" || value === "dark"
          ? value
          : media.matches
            ? "dark"
            : "light",
      );
    }
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function revealFrom(x: number, y: number, update: () => void) {
    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition) {
      update();
      return;
    }
    const root = document.documentElement.style;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.setProperty("--vt-x", `${x}px`);
    root.setProperty("--vt-y", `${y}px`);
    root.setProperty("--vt-r", `${radius}px`);
    doc.startViewTransition(update);
  }

  function toggle() {
    const next: Theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    chosen.current = true;
    chosenInSession = true;
    setPulls((count) => count + 1);
    pullChime(motion.current);
    const rect = chime.current?.getBoundingClientRect();
    const update = () => flushSync(() => applyTheme(next, setTheme));
    if (rect) {
      revealFrom(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        update,
      );
    } else {
      update();
    }
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // A denied storage write must not prevent changing the visible theme.
    }
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="夜间模式"
      className="pull-cord"
      onClick={toggle}
    >
      <span className="pull-cord-sway" ref={cordRef}>
        <span
          className="pull-cord-chain"
          key={pulls}
          data-pulled={pulls > 0 ? true : undefined}
        >
          <span className="pull-cord-line" aria-hidden="true" />
          <span className="pull-cord-bell" ref={bellRef}>
            <svg
              className="pull-cord-chime"
              ref={chime}
              viewBox="0 0 24 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle
                cx="12"
                cy="2"
                r="1.4"
                fill="currentColor"
                stroke="none"
              />
              <path d="M4 15C4 8.9 7.6 4.5 12 4.5S20 8.9 20 15Z" />
              <path d="M3 15h18" />
              <rect x="10.5" y="18" width="3" height="16" rx="1.5" />
            </svg>
          </span>
        </span>
      </span>
    </button>
  );
}
