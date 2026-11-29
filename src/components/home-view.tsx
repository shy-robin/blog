import Link from "next/link";
import { ContactIcon } from "./contact-icon";
import { PostRow } from "./post-list";
import { QQContact } from "./qq-contact";
import { SanityImage } from "./sanity-image";
import { WeChatContact } from "./wechat-contact";
import type { Post } from "@/sanity/posts";
import { imageDimensions, imageUrl } from "@/sanity/images";
import {
  contactEmailUrl,
  qqContactUrls,
  safeExternalUrl,
  type Profile,
} from "@/lib/portfolio";

export const RECENT_POST_COUNT = 8;

export function HomeView({
  profile,
  posts,
}: {
  profile: Profile;
  posts: Post[];
}) {
  const name = profile.name || "ShyRobin";
  const avatar = imageUrl(profile.avatar, 200);
  const github = safeExternalUrl(profile.githubUrl);
  const email = contactEmailUrl(profile.email);
  const qq = qqContactUrls(profile.qq);
  const wechatQr = imageUrl(profile.wechatQrCode, 600);
  const avatarFallback = (
    <span className="profile-initial" aria-hidden="true">
      {name.slice(0, 1).toUpperCase()}
      <span className="brand-dot">.</span>
    </span>
  );
  const recent = posts.slice(0, RECENT_POST_COUNT);
  return (
    <div className="home">
      <section className="home-profile" aria-label="个人信息">
        <div className="home-identity">
          <h1>
            {name}
            <span className="brand-dot">.</span>
          </h1>
          {profile.intro && <p className="home-intro">{profile.intro}</p>}
          <ul className="home-contacts" aria-label="联系与订阅">
            {github && (
              <li>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <ContactIcon name="github" />
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={email} aria-label="发送邮件">
                  <ContactIcon name="mail" />
                </a>
              </li>
            )}
            {qq && (
              <li>
                <QQContact urls={qq} />
              </li>
            )}
            {wechatQr && (
              <li>
                <WeChatContact
                  src={wechatQr}
                  {...imageDimensions(profile.wechatQrCode)}
                />
              </li>
            )}
            <li>
              <a href="/feed.xml" aria-label="RSS 订阅">
                <ContactIcon name="rss" />
              </a>
            </li>
          </ul>
        </div>
        <div className="home-avatar">
          {avatar ? (
            <SanityImage
              src={avatar}
              alt={profile.avatar?.alt || `${name} 的头像`}
              {...imageDimensions(profile.avatar)}
              sizes="96px"
              fallback={avatarFallback}
            />
          ) : (
            avatarFallback
          )}
        </div>
      </section>
      <section className="home-recent" aria-labelledby="home-recent-heading">
        <div className="home-recent-heading">
          <h2 id="home-recent-heading">最近文章</h2>
        </div>
        {recent.length ? (
          <ul className="post-list">
            {recent.map((post) => (
              <PostRow key={post._id} post={post} />
            ))}
          </ul>
        ) : (
          <p className="home-empty">文章正在准备中。</p>
        )}
        {recent.length > 0 && (
          <p className="home-more">
            <Link href="/posts">查看全部</Link>
          </p>
        )}
      </section>
    </div>
  );
}
