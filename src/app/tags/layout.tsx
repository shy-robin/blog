import { BlogShell } from "@/components/blog-shell";

export default function TagsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BlogShell active="tags">{children}</BlogShell>;
}
