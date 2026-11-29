import Link from "next/link";
import type { Post } from "@/sanity/posts";
import { formatPostDate, groupPostsByYear } from "@/lib/post-archive";

export function PostRow({ post }: { post: Post }) {
  return (
    <li className="post-row">
      <Link href={`/posts/${encodeURIComponent(post.slug)}`}>{post.title}</Link>
      {post.publishedAt && (
        <time dateTime={post.publishedAt}>
          {formatPostDate(post.publishedAt)}
        </time>
      )}
    </li>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length)
    return (
      <div className="empty-state">
        <h2>文章正在准备中</h2>
        <p>这里将记录前端开发中的实践与思考，欢迎下次再来。</p>
      </div>
    );
  return (
    <div className="post-archive">
      {groupPostsByYear(posts).map((group) => (
        <section className="post-year" key={group.year || "undated"}>
          <h2>
            {group.year || "未标注日期"}
            <span className="article-count">{group.posts.length} 篇</span>
          </h2>
          <ul className="post-list">
            {group.posts.map((post) => (
              <PostRow key={post._id} post={post} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
