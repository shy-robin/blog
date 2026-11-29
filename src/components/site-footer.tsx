import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="页脚链接">
        <ul className="footer-links">
          <li>
            <Link href="/posts">文章</Link>
          </li>
          <li>
            <Link href="/tags">标签</Link>
          </li>
          <li>
            <Link href="/projects">项目</Link>
          </li>
          <li>
            <Link href="/about">关于</Link>
          </li>
          <li>
            <a href="/feed.xml">RSS</a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
