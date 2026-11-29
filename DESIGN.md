# Personal site visual system

Reference-directed redesign of the existing site following the user's request to borrow cali.so's style, with their confirmed light/dark switch. Replaces the previous large blue hero and wide layout.

## Layout and hierarchy

A centred personal page without vertical boundary rules, 880px wide on every page with 80px side insets, so the content column is 720px on every page (about, projects, home, index and articles alike); text and header edges stay put when moving between pages. The home page `/` shows the profile (avatar, name and introduction), a row of contact icons and the eight most recent articles, with a link to the full index at `/posts`. The about page carries the full introduction, blog purpose and contact details. Subpages share this frame. A top header carries the ShyRobin wordmark on the left and four labeled destinations (writing, tags, projects, about) plus a theme switch on the right. The current page is marked with a foreground label and a 2px accent underline. The header scrolls with the page, and the bottom reserves 48px plus the safe-area inset. Content is separated by spacing and surface tints rather than divider rules or framed cards; the floating phone contents menu keeps its outline.

No fabricated shelves, music collection, biography, portraits or project counts. Render only real published content; section labels describe content rather than arbitrary sequence numbers.

The article index is a minimal list: every published article on one page, grouped by publication year. Each group heading shows the year and its article count; each year heading has a narrow accent block in the left margin. Each row shows only the title on the left and the `MM-DD` date on the right, separated by spacing rather than rules. Long titles stay on one line and end with an ellipsis; the full title is on the article page. Excerpts, thumbnails, list tags, search and tag filters are removed. `/posts?q=…`, `/posts?tag=…` and `/posts?page=…` render the same full list without redirecting; the canonical URL is `/posts`.

The about page uses a two-column spread, chosen from several reference directions: a left identity column (transparent avatar at 96px desktop, 80px mobile, name, short introduction, basic information and contacts) sits beside a reading column of the bio, interests, experience and blog note, with 56px between them. The spread is 880px wide on desktop, like the list pages, and stacks into one column on phones with the identity first. Public details are ordered label/value rows configured in the Sanity profile. Dedicated gender, birth date, hometown, school and occupation fields supply the standard rows; age is calculated by the current Shanghai date and the full birth date is not displayed. City rows are omitted, while the existing display name remains the default identity row. No age, school, family or other biographical details are inferred from the reference. Missing or failed avatar images show a transparent initial. Phones stack headings above content. Links retain at least 44px touch targets.

The browser tab icon is the Sanity profile avatar, served by `/site-icon` and refreshed with the profile cache; without an avatar it falls back to the author initial on the accent colour.

The footer is a single centred row of five links separated by small dots: writing, tags, projects, about and RSS. Only existing pages are linked, and links use 44px targets. Copyright, clock, timezone and location are omitted. Missing contact data is omitted; no social accounts are invented. The footer sits at the bottom of the viewport on short pages and follows the content on long pages; it keeps the same 48px plus safe-area distance from the bottom edge in both cases.

Contacts are not shown in the footer. The about page carries them as labeled rows read from the Sanity profile. The WeChat friend QR image is kept in Sanity but is not rendered on any page at present; if it is used again, it must be served as a Sanity asset through the blog image optimizer and never committed to the repository.

## Tokens

User-selected palette: One Light for light mode, One Dark for dark mode. Layout and typography continue to follow the cali.so reference.

One Light: background #fafafa, foreground #383a42, muted #626772, surface #eaeaeb, line #dbdbdc, focus #4078f2. Link/button accent #2f63cb is a darker blue for readable small text; selection #e5e5e6 with #383a42 text.

One Dark: background #282c34, foreground #abb2bf, muted #939baa, surface #21252b, line #3e4451, accent/focus #61afef. Selection #3e4451 with #d7dae0 text. Secondary text is brighter than syntax comments so article dates and navigation remain readable.

All interface surfaces use semantic CSS variables, including forms, tags, empty states, code surrounds, focus, selection and the header. Code blocks use Shiki's bundled `one-light` / `one-dark-pro` themes with CSS-variable switching. Fonts and theme resources are served locally without a third-party runtime dependency.

Palette sources: [One Light](https://github.com/atom/one-light-syntax/blob/master/styles/colors.less), [One Dark](https://github.com/atom/one-dark-syntax/blob/master/styles/colors.less), and the installed Shiki themes' VS Code UI color maps.

## Typography

The interface and article prose use self-hosted Sarasa Gothic SC (Regular 400 for text, SemiBold 600 for headings), with PingFang SC and Microsoft YaHei as system fallbacks. Sarasa pairs an Iosevka-based Latin with Source Han Sans Chinese, so Chinese and Latin share one stroke weight. Code, dates, counts and tags use self-hosted Hack Nerd Font (Regular and Bold), and Chinese characters inside code fall back to Sarasa. Page titles, article titles, section headings and status titles use SemiBold 600 at a modest size; list titles, labels, empty states and body text use weight 400. Headings are set smaller than before so that the weight carries the hierarchy rather than size alone. The Sarasa WOFF2 files are 66 unicode-range slices (33 Regular, 33 SemiBold) built from the GB2312 hanzi and symbol set plus Latin, and the Hack files are a Latin subset; both keep their licence files beside them (OFL for Sarasa, MIT and Bitstream Vera for Hack) and are emitted as hashed same-origin assets by Next.js. Browsers request only the slices needed for visible characters, with font-display swap. Utility text is 12–13px; the about page carries the personal introduction. Year headings on the article index are 20px; article rows use the body size. Inner article bodies use 16px on desktop and 15px on mobile, with a 2.0 line height. Monospace only for dates, counts and code.

Reading refinements retain the frame and existing content. The article page shows the date, an optional `更新于` date when the update falls on another day, reading minutes and word count on one line, with dot separators; tags sit on the line below as plain `#tag` text in the muted colour, not links and not capsules. The article table of contents sits in a fixed rail to the right of the 720px reading column from 1360px wide. It lists only top-level headings; the subheadings of the section the reader is in expand beneath it and collapse when the reader moves on. The current heading is marked with a 2px accent bar and a foreground label; narrower screens keep it as a collapsible list above the text. Article titles, subheadings and quotes use the same face at weight 400, and the summary is set larger than the body without a rule. Quotes and the table of contents use a subtle semantic surface (#f3f3f4 / #2c313a); code blocks scroll internally and never widen the page. Each tag on the tag index sits on its own row.

## Interaction

Switching header destinations plays a short 70ms wooden tap after a user navigation gesture. Its normalized peak amplitude is 0.65, with headroom below clipping; the final perceived volume depends on the device and media-volume setting. A filtered strike and quickly damped resonances replace the electronic pitch sweep; the locally generated buffer is reused between taps. There is no audio download or autoplay. Re-selecting the current destination, hovering, opening a modified link, and theme changes stay silent. Unsupported or blocked audio never interrupts navigation.

Audio context resumption and source start both run synchronously inside the navigation gesture, rather than starting playback in a resume-promise callback. Suspended contexts queue the short source until resumption so stricter mobile gesture handling can recognize the tap.

Writing routes share their shell through the posts layout. A route loading boundary shows a static, accessible article placeholder while server content is pending; it does not animate or block navigation. The header prefetches the writing index and its data in production so the primary destination can be ready before a tap. Network delays can still occur on cold or uncached requests.

The writing index fetches every published article from Sanity in one query, ordered by publication date. There is no pagination, search or tag filtering; the page renders the full list grouped by year.

44px minimum navigation and theme targets, visible keyboard outline, native links and preserved skip link. Light/dark follows system preference until explicitly chosen; persist explicit choice when storage is available. Apply theme before paint. With storage blocked, switching still works in memory. Respect reduced motion.

The header is a plain row with no capsule, no avatar and no rules. The brand is the 28px avatar (served by `/site-icon`) followed by the text "Robin's Blog" at 20px in the body face; it links to the home page. The three links are 16px with 44px-high targets; the current page uses the foreground colour and a 2px accent underline, while other links stay muted. The theme switch is a 44px round button at the end of the row. Navigation links keep the same navigation sound as before.

Following the user's cali.so reference, icons use precise rounded 1.5px strokes and quiet duotone fills. Header links show their names as text, so no tooltips are needed. The current route is marked only through aria-current; navigation targets have no selected background. The theme switch keeps its icon and an accessible name, and it shows a surface tint on hover and focus. Reduced-motion mode removes spatial transitions while preserving visible state and keyboard focus. Palette and page layout stay unchanged.

The about-page contact section is labeled 联系方式 and lists 邮箱, 扣扣 and 微信 as separate definition rows. Every value is read from Sanity; missing values are omitted. The email remains a mailto link, and the QQ/WeChat account text has no copy controls.
