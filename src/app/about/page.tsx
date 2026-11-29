import type { Metadata } from "next";
import { BlogShell } from "@/components/blog-shell";
import { SanityImage } from "@/components/sanity-image";
import { getProfile } from "@/sanity/portfolio";
import { displayProfile, contactEmailUrl } from "@/lib/portfolio";
import { imageUrl, imageDimensions } from "@/sanity/images";
import { getPageMetadata } from "@/lib/seo";
import { ArticleBody } from "@/components/article-body";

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
  const avatar = imageUrl(profile.avatar, 400);
  const email = contactEmailUrl(profile.email);
  const qq = profile.qq?.trim();
  const wechat = profile.wechat?.trim();
  const avatarFallback = (
    <span className="profile-initial" aria-hidden="true">
      {profile.name.slice(0, 1).toUpperCase()}
      <span className="brand-dot">.</span>
    </span>
  );
  const paragraphs =
    profile.bio
      ?.split(/\n\s*\n/)
      .map((text) => text.trim())
      .filter(Boolean) || [];
  const contacts: { label: string; value: string; href?: string }[] = [];
  if (email)
    contacts.push({ label: "邮箱", value: profile.email || "", href: email });
  if (qq) contacts.push({ label: "扣扣", value: qq });
  if (wechat) contacts.push({ label: "微信", value: wechat });
  return (
    <BlogShell active="about" className="about-shell">
      <div className="about-page">
        <h1 className="about-title">关于</h1>
        <header className="about-identity">
          <div className="about-identity-text">
            <p className="about-name">
              {profile.name}
              <span className="brand-dot">.</span>
            </p>
            <p className="about-headline">{profile.intro}</p>
          </div>
          <div className="profile-avatar">
            {avatar ? (
              <SanityImage
                src={avatar}
                alt={profile.avatar?.alt || `${profile.name} 的头像`}
                {...imageDimensions(profile.avatar)}
                sizes="(max-width: 520px) 72px, 96px"
                priority
                fallback={avatarFallback}
              />
            ) : (
              avatarFallback
            )}
          </div>
        </header>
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
        {!!contacts.length && (
          <p className="about-contact" aria-label="联系方式">
            {contacts.map((item, index) => (
              <span key={item.label}>
                {index > 0 && " · "}
                {item.label}{" "}
                {item.href ? <a href={item.href}>{item.value}</a> : item.value}
              </span>
            ))}
          </p>
        )}
      </div>
    </BlogShell>
  );
}
