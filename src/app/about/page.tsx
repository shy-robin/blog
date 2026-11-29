import type { Metadata } from "next";
import { BlogShell } from "@/components/blog-shell";
import { ArticleBody } from "@/components/article-body";
import { getProfile } from "@/sanity/portfolio";
import { displayProfile } from "@/lib/portfolio";
import { getPageMetadata } from "@/lib/seo";

const aboutPlaceholder =
  "这里是关于页的正文。在 Sanity 的「个人资料」里填写「关于正文」后，这段内容会被替换。";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const profile = displayProfile(await getProfile().catch(() => null));
  return getPageMetadata(
    "关于",
    "/about",
    `${profile.name} · ${profile.intro}`,
  );
}

export default async function AboutPage() {
  const profile = displayProfile(await getProfile().catch(() => null));
  const paragraphs =
    profile.bio
      ?.split(/\n\s*\n/)
      .map((text) => text.trim())
      .filter(Boolean) || [];
  return (
    <BlogShell active="about" className="about-shell">
      <div className="about-page">
        <h1 className="about-title">关于</h1>
        {profile.aboutBody?.length ? (
          <ArticleBody body={profile.aboutBody} />
        ) : (
          <div className="about-copy">
            {(paragraphs.length ? paragraphs : [aboutPlaceholder]).map(
              (paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ),
            )}
          </div>
        )}
      </div>
    </BlogShell>
  );
}
