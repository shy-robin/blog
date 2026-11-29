"use client";

import { useRef } from "react";
import { scrollToTop, useReadingProgress } from "./article-reading";

const SHOW_AFTER_PERCENT = 10;

export function ArticleBackToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const progress = useReadingProgress(button);
  const visible = progress >= SHOW_AFTER_PERCENT;

  return (
    <button
      ref={button}
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      onClick={scrollToTop}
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
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
