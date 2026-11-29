import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackArrow } from "@/components/back-arrow";
import { PostList } from "@/components/post-list";
import { getPostsByTag } from "@/sanity/posts";
import { site, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ tag: string }> };

async function loadTag({ params }: Props) {
  const { tag } = await params;
  const name = decodeURIComponent(tag);
  return { name, posts: await getPostsByTag(name) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, posts } = await loadTag(props);
  if (!posts.length) notFound();
  const title = `#${name}`;
  const url = absoluteUrl(`/tags/${encodeURIComponent(name)}`);
  return {
    title,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      title: `${title} | ${site.name}`,
      url,
      siteName: site.name,
      locale: "zh_CN",
      images: [absoluteUrl("/og")],
    },
  };
}

export default async function TagPage(props: Props) {
  const { name, posts } = await loadTag(props);
  if (!posts.length) notFound();
  return (
    <div className="posts-column">
      <Link className="back-link" href="/tags">
        <BackArrow />
        所有标签
      </Link>
      <section className="page-intro">
        <h1>
          #{name}
          <span className="article-count">{posts.length} 篇</span>
        </h1>
      </section>
      <PostList posts={posts} />
    </div>
  );
}
