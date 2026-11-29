"use client";

import { useRef, useState } from "react";
import { scrollToTop, useReadingProgress } from "./article-reading";

const SHOW_AFTER_PERCENT = 10;

export function ArticleBackToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const progress = useReadingProgress(button);
  const visible = progress >= SHOW_AFTER_PERCENT;
  const [launching, setLaunching] = useState(false);
  const className = [
    "back-to-top",
    visible && "is-visible",
    launching && "is-launching",
  ]
    .filter(Boolean)
    .join(" ");

  function launch() {
    setLaunching(true);
    scrollToTop();
  }

  return (
    <button
      ref={button}
      type="button"
      className={className}
      onClick={launch}
      title="回到顶部"
      aria-label={`回到顶部，阅读进度 ${progress}%`}
      tabIndex={visible ? 0 : -1}
    >
      <svg
        className="back-to-top-ring"
        viewBox="0 0 52 52"
        fill="none"
        strokeWidth="2"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="26" cy="26" r="24" className="progress-track" />
        <circle
          cx="26"
          cy="26"
          r="24"
          className="progress-fill"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - progress}
          transform="rotate(-90 26 26)"
        />
      </svg>
      <svg
        className="back-to-top-rocket"
        width="18"
        height="18"
        viewBox="0 0 1024 1024"
        fill="currentColor"
        onAnimationEnd={() => setLaunching(false)}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M520.647111 9.557333a26.168889 26.168889 0 0 0-27.648 0 438.897778 438.897778 0 0 0-206.620444 372.337778c0 22.186667 1.706667 44.259556 5.12 66.104889a26.510222 26.510222 0 0 1-3.584 17.749333A343.096889 343.096889 0 0 0 238.933333 643.413333c0 29.354667 3.640889 58.595556 10.865778 86.926223 6.200889 24.120889 39.367111 26.624 49.777778 3.982222 16.440889-35.612444 39.822222-68.494222 68.835555-97.507556 2.048 2.844444 3.925333 5.916444 6.030223 8.760889a1766.968889 1766.968889 0 0 0 264.647111 0c2.161778-2.844444 3.982222-5.859556 6.087111-8.760889 28.956444 29.013333 52.337778 61.895111 68.778667 97.564445 10.410667 22.584889 43.633778 20.081778 49.777777-3.982223 7.281778-28.444444 10.922667-57.628444 10.922667-86.983111a343.324444 343.324444 0 0 0-48.924444-177.550222 26.453333 26.453333 0 0 1-3.584-17.749333A438.897778 438.897778 0 0 0 520.647111 9.557333zM595.569778 337.351111a88.746667 88.746667 0 1 1-177.493334 0 88.746667 88.746667 0 0 1 177.493334 0z m-171.918222 444.359111c0 38.115556 37.262222 236.657778 83.171555 236.657778 45.966222 0 83.171556-198.542222 83.171556-236.657778 0-38.058667-37.205333-68.835556-83.171556-68.835555-45.909333 0-83.171556 30.833778-83.171555 68.835555z" />
      </svg>
    </button>
  );
}
