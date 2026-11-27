import { SiteHeader, type NavPage } from "./site-header";
import { SiteFooter } from "./site-footer";

export function BlogShell({
  children,
  active,
  className,
}: {
  children: React.ReactNode;
  active?: NavPage;
  className?: string;
}) {
  return (
    <div className={className ? `blog-shell ${className}` : "blog-shell"}>
      <a className="skip-link" href="#main">
        跳到正文
      </a>
      <SiteHeader active={active} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
