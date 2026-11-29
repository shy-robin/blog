"use client";

import { useRef } from "react";
import {
  ReadingRing,
  scrollToTop,
  useReadingProgress,
} from "./article-reading";

export function ArticleRailTools() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useReadingProgress(root);

  return (
    <div className="article-rail-tools" ref={root}>
      <button
        type="button"
        onClick={scrollToTop}
        title="回到顶部"
        aria-label={`回到顶部，阅读进度 ${progress}%`}
      >
        <ReadingRing progress={progress} />
      </button>
    </div>
  );
}
