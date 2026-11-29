import "server-only";
import { cache } from "react";
import { client, previewClient } from "./client";
import type { PortableTextBlock } from "@portabletext/types";

export type PostImage = {
  _type: "image";
  _key?: string;
  alt?: string;
  asset?: { _ref?: string };
};
export type CodeBlock = {
  _type: "codeBlock";
  _key: string;
  language?: string;
  code?: string;
};
export type PostBody = PortableTextBlock | PostImage | CodeBlock;
export type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  updatedAt?: string;
  revisedAt?: string;
  tags?: string[];
  coverImage?: PostImage;
  body?: PostBody[];
};
const options = { next: { revalidate: 60, tags: ["posts"] } };
const fields = `_id,title,"slug":slug.current,excerpt,publishedAt,"updatedAt":_updatedAt,revisedAt,tags,coverImage`;
export const getPosts = cache(
  async (): Promise<Post[]> =>
    client.fetch(
      `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc, _createdAt desc){${fields}}`,
      {},
      options,
    ),
);
export const getTagCounts = cache(async () => {
  const counts = new Map<string, number>();
  for (const post of await getPosts()) {
    for (const tag of new Set(post.tags || []))
      counts.set(tag, (counts.get(tag) || 0) + 1);
  }
  return Array.from(counts, ([name, count]) => ({ name, count }));
});
export const getPostsByTag = cache(async (tag: string) =>
  (await getPosts()).filter((post) => post.tags?.includes(tag)),
);
export const getPost = cache(
  async (slug: string, draft = false): Promise<Post | null> => {
    if (draft)
      return previewClient().fetch(
        `*[_type == "post" && slug.current == $slug][0]{${fields},body}`,
        { slug },
        { cache: "no-store" },
      );
    return client.fetch(
      `*[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0]{${fields},body}`,
      { slug },
      options,
    );
  },
);
export function formatArticleDate(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return "";
  const parts = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Shanghai",
  }).formatToParts(new Date(value));
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value;
  return `${part("year")}年${part("month")}月${part("day")}日`;
}
export function formatDate(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return "";
  const parts = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Shanghai",
  }).formatToParts(new Date(value));
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value;
  return `${part("year")}/${part("month")}/${part("day")}`;
}
export function getHeadings(body: PostBody[] = []) {
  return body.flatMap((block) => {
    if (
      block._type !== "block" ||
      !("style" in block) ||
      !["h2", "h3"].includes(block.style || "")
    )
      return [];
    const text = block.children
      .map((child) => ("text" in child ? child.text : ""))
      .join("");
    return text
      ? [{ id: `heading-${block._key}`, text, level: block.style }]
      : [];
  });
}
