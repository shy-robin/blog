import { SiteHeader, type NavPage } from "./site-header";
import { getProfile } from "@/sanity/portfolio";
import { displayProfile } from "@/lib/portfolio";
import { SiteFooter } from "./site-footer";

export async function BlogShell({
  children,
  active,
  className,
}: {
  children: React.ReactNode;
  active?: NavPage;
  className?: string;
}) {
  // Navigation should remain usable if the optional profile cannot be loaded.
  const profile = displayProfile(await getProfile().catch(() => null));
  return (
    <div className={className ? `blog-shell ${className}` : "blog-shell"}>
      <a className="skip-link" href="#main">
        跳到正文
      </a>
      <SiteHeader active={active} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter profile={profile} />
    </div>
  );
}
