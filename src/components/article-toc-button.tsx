"use client";

import { useEffect, useState } from "react";
import { useActiveHeadingId } from "./article-reading";

export function ArticleTocButton({
  headings,
}: {
  headings: { id: string; text: string; level?: string }[];
}) {
  const [open, setOpen] = useState(false);
  const activeId = useActiveHeadingId(headings);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {open && (
        <nav className="article-toc-sheet" aria-label="文章目录">
          <ol>
            {headings.map((heading) => (
              <li
                key={heading.id}
                className={heading.level === "h3" ? "toc-nested" : ""}
              >
                <a
                  href={`#${heading.id}`}
                  aria-current={
                    activeId === heading.id ? "location" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <button
        type="button"
        className="article-toc-button"
        aria-label="文章目录"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
        </svg>
      </button>
    </>
  );
}
