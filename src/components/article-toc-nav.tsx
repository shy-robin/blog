"use client";

import { useEffect, useRef } from "react";
import { useActiveHeadingId } from "./article-reading";

type Heading = { id: string; text: string; level?: string };

function groupHeadings(headings: Heading[]) {
  const groups: { head: Heading; children: Heading[] }[] = [];
  for (const heading of headings) {
    const last = groups[groups.length - 1];
    if (heading.level === "h3" && last) last.children.push(heading);
    else groups.push({ head: heading, children: [] });
  }
  return groups;
}

export function ArticleTocNav({ headings }: { headings: Heading[] }) {
  const listRef = useRef<HTMLElement>(null);
  const activeId = useActiveHeadingId(headings);
  const groups = groupHeadings(headings);
  const activeGroup = groups.findIndex(
    (group) =>
      group.head.id === activeId ||
      group.children.some((child) => child.id === activeId),
  );

  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLAnchorElement>(
      'a[aria-current="location"]',
    );
    if (!list || !item) return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [activeId]);

  return (
    <nav ref={listRef} aria-label="文章目录">
      <p className="article-rail-label">目录</p>
      <ol>
        {groups.map((group, index) => (
          <li
            key={group.head.id}
            className={index === activeGroup ? "is-active" : ""}
          >
            <a
              href={`#${group.head.id}`}
              title={group.head.text}
              aria-current={activeId === group.head.id ? "location" : undefined}
            >
              {group.head.text}
            </a>
            {index === activeGroup && !!group.children.length && (
              <ol className="toc-children">
                {group.children.map((child) => (
                  <li key={child.id}>
                    <a
                      href={`#${child.id}`}
                      title={child.text}
                      aria-current={
                        activeId === child.id ? "location" : undefined
                      }
                    >
                      {child.text}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
