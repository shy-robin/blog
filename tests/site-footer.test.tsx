import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteFooter } from "../src/components/site-footer";

test("footer shows only the five site destinations", () => {
  const html = renderToStaticMarkup(<SiteFooter />);
  for (const href of ["/posts", "/tags", "/projects", "/about", "/feed.xml"]) {
    assert.ok(html.includes(`href="${href}"`));
  }
  assert.match(html, /aria-label="页脚链接"/);
  assert.match(html, /footer-links/);
  assert.match(html, />文章</);
  assert.match(html, />标签</);
  assert.match(html, />项目</);
  assert.match(html, />关于</);
  assert.match(html, />RSS</);
  assert.doesNotMatch(
    html,
    /GitHub|Email|QQ|WeChat|mailto:|aria-haspopup|dialog/,
  );
});
