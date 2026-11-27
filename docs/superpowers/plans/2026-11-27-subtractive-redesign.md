# 减法式视觉整理实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 cali.so 方向上删除多余线框，统一为单一字体，让站点更安静。

**Architecture:** 所有视觉改动集中在 `src/app/globals.css`，不改组件结构和 TSX。字体通过重定义 `--font-display` 指向 LXGW 文楷，移除宋体。线框通过删除 `border` / `border-top` / `border-bottom` / `border-left` 声明替代，需要边界感的控件改用 `--surface` / `--surface-subtle` 底色。

**Tech Stack:** Next.js 15 (App Router), Tailwind（基础层）, 纯 CSS 变量, LXGW WenKai Screen 本地字体。

**Spec:** `docs/superpowers/specs/2026-11-27-subtractive-redesign-design.md`

## Global Constraints

- 页面结构、dock、配色（One Light / One Dark）、880px / 720px 宽度保持不变。
- 所有触控目标保持 44px 最小尺寸。
- 深浅色切换、键盘焦点（`:focus-visible`）、`prefers-reduced-motion` 不得退化。
- 字体只使用 LXGW WenKai Screen（当前仅提供 400 字重），等宽字体仅用于日期、计数和代码。
- 不引入新的外部字体或动效。

## Review Focus

1. 去掉列表分隔线后，相邻文章行的标题与摘要是否仍能区分。
2. 去掉代码块边框后，深色模式下代码块与正文背景是否仍可分辨。
3. 去掉项目卡片边框后，卡片与页面背景的对比是否足够。
4. 移动端（≤520px）下列表行、标签和页脚的布局是否仍然正常。
5. 去掉标题加粗后，层级是否仍能通过字号看出。

> 本项目没有 CSS 单元测试框架。以下验证以构建、格式检查和浏览器视觉检查为准，对应 Review Focus 的每一项都在任务 5 中列出。

## 计划偏差说明

设计文档写的是「字重收敛到 400 和 600 两档」。但 LXGW WenKai Screen 仅提供 400 字重，600 会被浏览器合成为假粗体，效果很差。因此本计划改为：**全站文字统一使用 400 字重，层级只靠字号和颜色区分**。该偏差需要你确认。

---

### Task 1: 统一字体

**Files:**

- Modify: `src/app/globals.css`（`:root` 的 `--font-display`，以及所有标题相关规则）

**Interfaces:**

- Consumes: 无
- Produces: `--font-display` 指向 LXGW 文楷栈，后续任务不再依赖宋体。

- [ ] **Step 1: 重定义 `--font-display`**

将 `:root` 中的 `--font-display` 改为：

```css
--font-display:
  "LXGW WenKai Screen", var(--font-geist-sans), "PingFang SC",
  "Microsoft YaHei", sans-serif;
```

- [ ] **Step 2: 将标题字重统一为 400**

以下选择器中的 `font-weight` 改为 `400`（不再使用 500、600、650、700）：

- `.index-heading h2, .section-heading h2`
- `.page-intro h1`
- `.post-title`
- `.article-header h1`
- `.article-body h1, .article-body h2`
- `.article-body h3`
- `.article-body h4`
- `.about-identity h1`
- `.about-identity h2`
- `.about-section h2`
- `.experience-list h3`
- `.project-content h2`
- `.comments-heading h2`
- `.empty-state h2, .empty-state h3`
- `.status-page h1`
- `.wechat-dialog h2`
- `.footer-column h2`
- `.profile-initial`（保留字号，字重改为 400）
- `.dock-avatar`（字重改为 400）

- [ ] **Step 3: 层级通过字号体现**

保留现有字号，不新增尺寸。仅确认以下层级递减：页面标题 28px → 文章标题 26–38px → 章节标题 20–26px → 列表标题 18px → 正文 14–16px → 辅助说明 12–13px。`.article-body h3` 从 20px 保持，`.article-body h4` 从 18px 保持。

- [ ] **Step 4: 运行构建确认 CSS 无语法错误**

Run: `npm run build`
Expected: 构建成功，无 CSS 报错。

- [ ] **Step 5: 提交**

```bash
git add src/app/globals.css
git commit -m "style: unify typography to a single font and weight"
```

---

### Task 2: 去掉分隔线与外框线

**Files:**

- Modify: `src/app/globals.css`

**Interfaces:**

- Consumes: Task 1 的字体统一结果。
- Produces: 无。

- [ ] **Step 1: 删除站点两侧竖线**

`.blog-shell` 删除 `border-inline: 1px solid var(--line);`。`@media (max-width: 520px)` 中两处 `border: 0;` 一并删除（`.blog-shell.about-shell, .blog-shell:has(.page-intro), .blog-shell:has(.posts-column), .blog-shell:has(.article)` 与 `.blog-shell`）。

- [ ] **Step 2: 删除列表与标题下横线**

- `.index-heading, .section-heading`：删除 `border-bottom: 1px solid var(--line);`
- `.post-row`：删除 `border-bottom: 1px solid var(--line);`；`.post-row:last-child` 整条规则删除。
- `.posts-loading-list`：删除 `border-top`。
- `.loading-post`：删除 `border-bottom`。
- `.about-identity dl > div, .about-contact-list > div`：删除 `border-bottom`。
- `.about-section h2`：删除 `border-bottom`，`padding-bottom` 改为 `0`。

- [ ] **Step 3: 删除页脚、正文区块和评论区分隔线**

- `.directory-footer`：删除 `border-top`。
- `.article-end`：删除 `border-top`。
- `.portfolio-bottom`：删除 `border-top`。
- `.comments-section`：删除 `border-top`。

- [ ] **Step 4: 删除微信弹窗与代码块的外框线**

- `.wechat-dialog`：删除 `border: 1px solid var(--line);`
- `.code-block`：删除 `border: 1px solid var(--line);`
- `.code-block figcaption`：删除 `border-bottom`。
- `.preview-banner`：删除 `border: 1px solid var(--line);`
- `.image-unavailable`：删除 `border: 1px solid var(--line);`

- [ ] **Step 5: 删除经历时间线的竖线**

`.experience-list li`：删除 `border-left`。保留 `::before` 圆点，`padding-left` 不变。

- [ ] **Step 6: 运行构建**

Run: `npm run build`
Expected: 构建成功。

- [ ] **Step 7: 提交**

```bash
git add src/app/globals.css
git commit -m "style: remove divider and frame rules"
```

---

### Task 3: 用底色替代卡片与控件的边框

**Files:**

- Modify: `src/app/globals.css`

**Interfaces:**

- Consumes: Task 2 的结果。
- Produces: 无。

- [ ] **Step 1: 项目卡片和空态卡片改用底色**

- `.project-card`：删除 `border: 1px solid var(--line);`，`background` 改为 `var(--surface-subtle)`。
- `.portfolio-empty`：删除 `border: 1px solid var(--line);`（已有 `background: var(--surface)`）。

- [ ] **Step 2: 评论操作按钮改用底色**

`.comments-action`：删除 `border: 1px solid var(--line);`，增加 `background: var(--surface);`。

- [ ] **Step 3: 浮动控件保留边界，但去掉 tooltip 的边框**

- `.dock-label`：删除 `border: 1px solid var(--line);`，`background` 改为 `var(--surface)`，以便与 dock 背景区分。
- `.site-dock` 与 `.article-toc` 的 `border` 保留（浮动在内容之上，需要边界）。此为实现者的决定，计划中记录。
- `.dock-separator` 保留（dock 三段式分区依据，`DESIGN.md` 已确定）。

- [ ] **Step 4: 确认标签与搜索框无需改动**

`.post-tags a`、`.article-tags a`、`.tag-filters a`、`.tags li`、`.post-search input` 已经是无边框底色样式，本任务不做改动。仅在 Task 5 的视觉检查中确认。

- [ ] **Step 5: 运行构建**

Run: `npm run build`
Expected: 构建成功。

- [ ] **Step 6: 提交**

```bash
git add src/app/globals.css
git commit -m "style: replace card and control borders with surface tints"
```

---

### Task 4: 同步设计文档

**Files:**

- Modify: `DESIGN.md`

**Interfaces:**

- Consumes: Task 1–3 的实际结果。
- Produces: 无。

- [ ] **Step 1: 更新线框相关段落**

在 `DESIGN.md` 的「Layout and hierarchy」中，把「fine vertical boundary rules」改为「without vertical boundary rules」。在 Interaction 与其他段落中，删除描述分隔线、卡片边框、代码块边框的句子，改为「用留白与底色区分内容」。`.site-dock` 与 `.article-toc` 的边界说明保留。

- [ ] **Step 2: 更新排版段落**

「Typography」段落改为：全站使用 LXGW WenKai Screen 单一字体，标题不再使用宋体。字重统一为 400，层级通过字号和颜色表达。等宽字体仅用于日期、计数和代码。删除「Page titles, article titles ... use the serif display face」这一句。

- [ ] **Step 3: 格式检查**

Run: `npm run format:check`
Expected: 通过；若提示 `DESIGN.md` 格式问题，运行 `npm run format` 后再检查。

- [ ] **Step 4: 提交**

```bash
git add DESIGN.md
git commit -m "docs: sync design notes with subtractive redesign"
```

---

### Task 5: 验证

**Files:** 无改动。

- [ ] **Step 1: 运行测试与格式检查**

Run: `npm test && npm run format:check && npm run build`
Expected: 全部通过。

- [ ] **Step 2: 启动本地服务并做视觉检查**

Run: `npm run dev`，然后用浏览器打开 `http://localhost:3000/posts`、`/about`、`/projects`，以及一篇文章页。分别检查浅色和深色模式。

对应 Review Focus：

- 文章列表行是否仍能区分（focus 1）。
- 深色模式下代码块与正文是否可分辨（focus 2）。
- 项目卡片与背景对比是否足够（focus 3）。
- 375px 宽度下列表、标签与页脚是否正常（focus 4）。
- 标题仅靠字号时层级是否清楚（focus 5）。

- [ ] **Step 3: 键盘与减少动效检查**

用 Tab 遍历 dock、列表链接和分页，确认 `:focus-visible` 轮廓可见。在系统中开启「减少动态效果」，确认 dock 和列表无位移动画。

- [ ] **Step 4: 确认无敏感信息**

Run: `git diff --cached`（提交前）逐行检查，确认只包含 CSS 与文档改动，不含 token、真实联系方式或个人资料。
