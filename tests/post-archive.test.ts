import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPostDate, groupPostsByYear } from "../src/lib/post-archive";

const posts = [
  { _id: "a", title: "新文章", publishedAt: "2026-11-24T10:00:00+08:00" },
  { _id: "b", title: "同年旧文", publishedAt: "2026-02-01T09:00:00+08:00" },
  { _id: "c", title: "去年文章", publishedAt: "2025-12-31T23:30:00+08:00" },
  { _id: "d", title: "无日期文章" },
];

test("groups published posts by Shanghai year and keeps order", () => {
  const groups = groupPostsByYear(posts);
  assert.deepEqual(
    groups.map((group) => [group.year, group.posts.map((post) => post._id)]),
    [
      ["2026", ["a", "b"]],
      ["2025", ["c"]],
      ["", ["d"]],
    ],
  );
});

test("uses Shanghai time when a UTC date falls on the previous year", () => {
  const groups = groupPostsByYear([
    { _id: "e", title: "跨年", publishedAt: "2025-12-31T17:00:00Z" },
  ]);
  assert.equal(groups[0].year, "2026");
});

test("formats publication dates as YYYY-MM-DD in Shanghai time", () => {
  assert.equal(formatPostDate("2026-11-24T10:00:00+08:00"), "2026-11-24");
  assert.equal(formatPostDate("2026-01-05T00:30:00+08:00"), "2026-01-05");
  assert.equal(formatPostDate(undefined), "");
  assert.equal(formatPostDate("not a date"), "");
});
