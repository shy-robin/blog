import assert from "node:assert/strict";
import { test } from "node:test";
import { groupTagsByInitial, tagInitial } from "../src/lib/tag-index";

test("tag initials use pinyin for Chinese names and letters for Latin names", () => {
  assert.equal(tagInitial("效率工具"), "X");
  assert.equal(tagInitial("阿里云"), "A");
  assert.equal(tagInitial("日志"), "R");
  assert.equal(tagInitial("docker"), "D");
  assert.equal(tagInitial("AI Agent"), "A");
  assert.equal(tagInitial("#特殊"), "#");
});

test("tags are grouped alphabetically with symbols last", () => {
  const groups = groupTagsByInitial([
    { name: "Zoe", count: 1 },
    { name: "#特殊", count: 1 },
    { name: "效率工具", count: 2 },
    { name: "Docker", count: 3 },
    { name: "Git", count: 4 },
  ]);
  assert.deepEqual(
    groups.map((group) => group.initial),
    ["D", "G", "X", "Z", "#"],
  );
  assert.deepEqual(
    groups[1].tags.map((tag) => tag.name),
    ["Git"],
  );
});
