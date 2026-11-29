"use client";

import { useEffect, useState } from "react";
import { ArticleTocNav } from "./article-toc-nav";

export function ArticleRail({
  headings,
  anchor: anchorSelector = ".article-content",
  ariaLabel,
}: {
  headings: { id: string; text: string; level?: string }[];
  anchor?: string;
  ariaLabel?: string;
}) {
  const [fixed, setFixed] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector(anchorSelector);
    if (!anchor) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setFixed(anchor.getBoundingClientRect().top < 48);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [anchorSelector]);

  return (
    <aside className={fixed ? "article-rail is-fixed" : "article-rail"}>
      <div className="article-rail-inner">
        {!!headings.length && (
          <ArticleTocNav headings={headings} ariaLabel={ariaLabel} />
        )}
      </div>
    </aside>
  );
}
