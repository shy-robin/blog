import type { Metadata } from "next";
import Link from "next/link";
import { draftMode } from "next/headers";
import { SanityImage } from "@/components/sanity-image";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { BackArrow } from "@/components/back-arrow";
import { ArticleRail } from "@/components/article-rail";
import { ArticleBackToTop } from "@/components/article-back-to-top";
import { ArticleMobileToc } from "@/components/article-mobile-toc";
import { PreviewBanner } from "@/components/preview-banner";
import { getPost, getHeadings, formatArticleDate } from "@/sanity/posts";
import { imageUrl, imageDimensions } from "@/sanity/images";
import { Comments } from "@/components/comments";
import { getPostMetadata } from "@/lib/seo";
import { getReadingStats } from "@/lib/reading-stats";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const draft = (await draftMode()).isEnabled;
  const post = await getPost(slug, draft);
  if (!post) notFound();
  const metadata = getPostMetadata(post);
  return draft
    ? { ...metadata, robots: { index: false, follow: false } }
    : metadata;
}
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const draft = (await draftMode()).isEnabled;
  const post = await getPost(slug, draft);
  if (!post) notFound();
  const headings = getHeadings(post.body);
  const stats = getReadingStats(post.body);
  const cover = imageUrl(post.coverImage);
  const showUpdated =
    !!post.revisedAt &&
    formatArticleDate(post.revisedAt) !== formatArticleDate(post.publishedAt);
  return (
    <>
      {draft && <PreviewBanner />}
      <article className="article">
        <header className="article-header">
          <Link className="back-link" href="/posts">
            <BackArrow />
            所有文章
          </Link>
          <h1>{post.title}</h1>
          <div className="article-meta">
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>
                {formatArticleDate(post.publishedAt)}
              </time>
            )}
            {showUpdated && (
              <time dateTime={post.revisedAt}>
                更新于 {formatArticleDate(post.revisedAt)}
              </time>
            )}
            <span>{stats.minutes} 分钟</span>
            <span>{stats.words} 字</span>
          </div>
          {!!post.tags?.length && (
            <ul className="article-tags" aria-label="文章标签">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link href={`/tags/${encodeURIComponent(tag)}`}>#{tag}</Link>
                </li>
              ))}
            </ul>
          )}
        </header>
        <div className="article-content">
          {post.excerpt && <p className="article-summary">{post.excerpt}</p>}
          {cover && (
            <div className="article-cover">
              <SanityImage
                key={cover}
                src={cover}
                alt={post.coverImage?.alt || ""}
                {...imageDimensions(post.coverImage)}
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          )}
          <div className="article-layout">
            {!!headings.length && (
              <ArticleMobileToc title={post.title} headings={headings} />
            )}
            <ArticleBody body={post.body || []} />
          </div>
          <div className="article-end">
            <span>感谢阅读</span>
            <Link href="/posts">继续浏览文章 →</Link>
          </div>
        </div>
        <ArticleRail headings={headings} />
        <Comments postId={post._id} />
        <ArticleBackToTop />
      </article>
    </>
  );
}
