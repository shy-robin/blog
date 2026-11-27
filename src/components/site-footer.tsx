import Link from "next/link";
import { QQContact } from "./qq-contact";
import { WeChatContact } from "./wechat-contact";
import { imageUrl, imageDimensions } from "@/sanity/images";
import {
  contactEmailUrl,
  safeExternalUrl,
  qqContactUrls,
  type Profile,
} from "@/lib/portfolio";

export function SiteFooter({ profile }: { profile: Profile }) {
  const github = safeExternalUrl(profile.githubUrl);
  const email = contactEmailUrl(profile.email);
  const qq = qqContactUrls(profile.qq);
  const wechatQr = imageUrl(profile.wechatQrCode, 600);
  return (
    <footer className="site-footer">
      <nav aria-label="页脚链接">
        <ul className="footer-links">
          <li>
            <Link href="/posts">文章</Link>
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
          {github && (
            <li>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub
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
          {email && (
            <li>
              <a href={email}>Email</a>
            </li>
          )}
        </ul>
      </nav>
    </footer>
  );
}
