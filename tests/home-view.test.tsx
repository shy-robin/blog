import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeView } from "../src/components/home-view";
import { ImageConfigContext } from "next/dist/shared/lib/image-config-context.shared-runtime";
import { imageConfigDefault } from "next/dist/shared/lib/image-config";
import nextConfig from "../next.config";
import type { Post } from "../src/sanity/posts";

const posts: Post[] = Array.from({ length: 10 }, (_, index) => ({
  _id: `post-${index}`,
  title: `示例文章 ${index + 1}`,
  slug: `example-${index + 1}`,
  publishedAt: `2026-0${(index % 9) + 1}-10T10:00:00+08:00`,
}));

const profile = {
  name: "示例作者",
  intro: "记录前端开发的实践与思考。",
  email: "hello@example.com",
  githubUrl: "https://github.com/example",
  qq: "123456789",
  wechatQrCode: {
    _type: "image" as const,
    asset: { _ref: "image-demo123-600x600-png" },
  },
};

function render(data: Parameters<typeof HomeView>[0]) {
  return renderToStaticMarkup(
    <ImageConfigContext.Provider
      value={{ ...imageConfigDefault, ...nextConfig.images }}
    >
      <HomeView {...data} />
    </ImageConfigContext.Provider>,
  );
}

test("home shows profile, contact icons and the eight most recent articles", () => {
  const html = render({ profile, posts });
  assert.match(html, /示例作者/);
  assert.match(html, /记录前端开发的实践与思考。/);
  for (const href of [
    "https://github.com/example",
    "mailto:hello@example.com",
    "/feed.xml",
    "/posts",
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.match(html, /wpa\.qq\.com/);
  assert.match(html, /aria-haspopup="dialog"/);
  assert.match(html, /全部文章/);
  assert.equal((html.match(/href="\/posts\/example-/g) || []).length, 8);
  assert.doesNotMatch(html, /示例文章 9|示例文章 10/);
  assert.doesNotMatch(html, /twitter|t\.me|x\.com/i);
});

test("home omits contacts that are not supplied", () => {
  const html = render({ profile: { name: "示例作者" }, posts: [] });
  assert.doesNotMatch(html, /github\.com|mailto:|wpa\.qq\.com|aria-haspopup/);
  assert.match(html, /href="\/feed\.xml"/);
  assert.match(html, /文章正在准备中/);
});
