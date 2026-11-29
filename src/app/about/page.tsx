import type { Metadata } from "next";
import { BlogShell } from "@/components/blog-shell";
import { SanityImage } from "@/components/sanity-image";
import { getProfile } from "@/sanity/portfolio";
import { displayProfile, contactEmailUrl, profileInfo } from "@/lib/portfolio";
import { imageUrl, imageDimensions } from "@/sanity/images";
import { getPageMetadata } from "@/lib/seo";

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
  const basicInfo = profileInfo(profile);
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
        {!!paragraphs.length && (
          <section className="about-section">
            <h2>我是谁？</h2>
            <div className="about-copy">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}
        {!!basicInfo.length && (
          <section
            className="about-section"
            aria-labelledby="basic-info-heading"
          >
            <h2 id="basic-info-heading">基本信息</h2>
            <ul className="about-list">
              {basicInfo.map((item) => (
                <li key={item._key}>
                  <span className="about-list-label">{item.label}</span>
                  {item.value}
                </li>
              ))}
            </ul>
          </section>
        )}
        {!!profile.interests.length && (
          <section className="about-section">
            <h2>关注方向</h2>
            <p className="about-copy">
              {Array.from(new Set(profile.interests)).join("、")}
            </p>
          </section>
        )}
        {!!profile.experiences.length && (
          <section className="about-section">
            <h2>技术经历</h2>
            <ol className="experience-list">
              {profile.experiences.map((item) => (
                <li key={item._key}>
                  {item.period && (
                    <p className="experience-period">{item.period}</p>
                  )}
                  <h3>{item.role}</h3>
                  {item.organization && (
                    <p className="experience-organization">
                      {item.organization}
                    </p>
                  )}
                  {item.summary && (
                    <p className="experience-summary">{item.summary}</p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
        {(email || qq || wechat) && (
          <section className="about-section" aria-labelledby="contact-heading">
            <h2 id="contact-heading">联系方式</h2>
            <ul className="about-list">
              {email && (
                <li>
                  <span className="about-list-label">邮箱</span>
                  <a href={email}>{profile.email}</a>
                </li>
              )}
              {qq && (
                <li>
                  <span className="about-list-label">扣扣</span>
                  {qq}
                </li>
              )}
              {wechat && (
                <li>
                  <span className="about-list-label">微信</span>
                  {wechat}
                </li>
              )}
            </ul>
          </section>
        )}
        <section className="about-section">
          <h2>关于这个博客</h2>
          <div className="about-copy">
            <p>
              这里以 Web
              前端文章为主，记录真实工程中的问题、分析过程与方案取舍，也保留一些生活里的思考。
            </p>
          </div>
        </section>
      </div>
    </BlogShell>
  );
}
