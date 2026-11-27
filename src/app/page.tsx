import { BlogShell } from "@/components/blog-shell";
import { HomeView } from "@/components/home-view";
import { getPosts } from "@/sanity/posts";
import { getProfile } from "@/sanity/portfolio";
import { displayProfile } from "@/lib/portfolio";
import { getPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata() {
  const profile = displayProfile(await getProfile().catch(() => null));
  return getPageMetadata("首页", "/", profile.intro);
}

export default async function HomePage() {
  const [profile, posts] = await Promise.all([
    getProfile().catch(() => null),
    getPosts(),
  ]);
  return (
    <BlogShell>
      <HomeView profile={displayProfile(profile)} posts={posts} />
    </BlogShell>
  );
}
