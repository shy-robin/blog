import type { Metadata } from "next";
import Link from "next/link";
import { getTagCounts } from "@/sanity/posts";
import { groupTagsByInitial } from "@/lib/tag-index";
import { ArticleRail } from "@/components/article-rail";
import { site, absoluteUrl } from "@/lib/site";

const description = "按主题浏览文章的所有标签。";

export const metadata: Metadata = {
  title: "标签",
  description,
  alternates: { canonical: absoluteUrl("/tags") },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: `标签 | ${site.name}`,
    description,
    url: absoluteUrl("/tags"),
    siteName: site.name,
    locale: "zh_CN",
    images: [absoluteUrl("/og")],
  },
};

export default async function TagsPage() {
  const tags = await getTagCounts();
  const groups = groupTagsByInitial(tags);
  return (
    <div className="posts-column tag-page">
      <section className="page-intro">
        <h1>
          标签<span className="article-count">{tags.length}</span>
        </h1>
      </section>
      {groups.length ? (
        <>
          <div className="tag-index">
            {groups.map((group) => (
              <section
                className="tag-group"
                id={`tag-group-${group.initial}`}
                key={group.initial}
              >
                <h2>{group.initial}</h2>
                <ul>
                  {group.tags.map((tag) => (
                    <li key={tag.name}>
                      <Link href={`/tags/${encodeURIComponent(tag.name)}`}>
                        {tag.name}
                      </Link>
                      <span className="tag-leader" aria-hidden="true" />
                      <span className="tag-count">{tag.count}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <ArticleRail
            headings={groups.map((group) => ({
              id: `tag-group-${group.initial}`,
              text: group.initial,
            }))}
            anchor=".tag-index"
            ariaLabel="标签目录"
          />
        </>
      ) : (
        <div className="empty-state">
          <h2>标签正在准备中</h2>
        </div>
      )}
    </div>
  );
}
