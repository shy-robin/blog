const shanghai = { timeZone: "Asia/Shanghai" } as const;

function shanghaiParts(value: string) {
  const parts = new Intl.DateTimeFormat("en", {
    ...shanghai,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value || "";
  return { year: part("year"), month: part("month"), day: part("day") };
}

export function formatPostDate(value?: string) {
  if (!value || Number.isNaN(Date.parse(value))) return "";
  const { year, month, day } = shanghaiParts(value);
  return `${year}-${month}-${day}`;
}

export function groupPostsByYear<T extends { publishedAt?: string }>(
  posts: T[],
) {
  const groups = new Map<string, T[]>();
  for (const post of posts) {
    const year =
      post.publishedAt && !Number.isNaN(Date.parse(post.publishedAt))
        ? shanghaiParts(post.publishedAt).year
        : "";
    groups.set(year, [...(groups.get(year) || []), post]);
  }
  return Array.from(groups, ([year, items]) => ({ year, posts: items }));
}
