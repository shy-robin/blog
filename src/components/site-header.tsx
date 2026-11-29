"use client";

import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { playNavigationSound } from "@/lib/navigation-sound";

export type NavPage = "posts" | "tags" | "projects" | "about";
const destinations: { href: string; label: string; key: NavPage }[] = [
  { href: "/posts", label: "文章", key: "posts" },
  { href: "/tags", label: "标签", key: "tags" },
  { href: "/projects", label: "项目", key: "projects" },
  { href: "/about", label: "关于", key: "about" },
];

export function SiteHeader({ active }: { active?: NavPage }) {
  return (
    <header className="site-header">
      <Link className="site-logo" href="/">
        <Image
          className="site-logo-avatar"
          src="/site-icon"
          alt=""
          width={28}
          height={28}
          unoptimized
        />
        Robin&apos;s Blog
      </Link>
      <nav className="site-nav" aria-label="主导航">
        {destinations.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            prefetch={item.key === "posts" ? true : undefined}
            aria-current={active === item.key ? "page" : undefined}
            onNavigate={() => {
              if (active !== item.key) playNavigationSound();
            }}
          >
            {item.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
