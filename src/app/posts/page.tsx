import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/sanity/posts";
import { site, absoluteUrl } from "@/lib/site";

const description = "Web 前端开发的工程实践、技术方案与问题复盘。";

export const metadata: Metadata = {
  title: "文章",
  description,
  alternates: {
    canonical: absoluteUrl("/posts"),
    types: { "application/rss+xml": absoluteUrl("/feed.xml") },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: `文章 | ${site.name}`,
    description,
    url: absoluteUrl("/posts"),
    siteName: site.name,
    locale: "zh_CN",
    images: [absoluteUrl("/og")],
  },
  twitter: {
    card: "summary_large_image",
    title: `文章 | ${site.name}`,
    description,
    images: [absoluteUrl("/og")],
  },
};

export default async function PostsPage() {
  const posts = await getPosts();
  return (
    <div className="posts-column">
      <section className="page-intro">
        <h1>
          文章<span className="article-count">{posts.length}</span>
        </h1>
      </section>
      <PostList posts={posts} />
    </div>
  );
}
