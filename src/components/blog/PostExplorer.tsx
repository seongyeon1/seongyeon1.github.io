"use client";

import { useEffect, useState } from "react";
import type { Category } from "@/types/post";
import { categoryConfig } from "./CategoryBadge";
import PostList, { type PostListItem } from "./PostList";

const ALL = "all";

const PostExplorer = ({ posts }: { posts: PostListItem[] }) => {
  const [active, setActive] = useState<Category | typeof ALL>(ALL);

  // Static export has no server searchParams; read/write ?category= on the client.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && param in categoryConfig) setActive(param as Category);
  }, []);

  const select = (next: Category | typeof ALL) => {
    setActive(next);
    const url = new URL(window.location.href);
    if (next === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  };

  const counts = new Map<Category, number>();
  for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const tabs = [...counts].sort((a, b) => b[1] - a[1]);
  const visible = active === ALL ? posts : posts.filter((p) => p.category === active);

  const tabClass = (on: boolean) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-[color,background-color,scale] duration-150 ease-out-expo active:scale-[0.96] ${
      on
        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
        : "bg-white text-zinc-600 shadow-border hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
    }`;

  return (
    <>
      <div
        role="toolbar"
        aria-label="카테고리"
        className="scrollbar-hide -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <button type="button" aria-pressed={active === ALL} onClick={() => select(ALL)} className={tabClass(active === ALL)}>
          전체 <span className="tabular-nums opacity-60">{posts.length}</span>
        </button>
        {tabs.map(([cat, n]) => (
          <button key={cat} type="button" aria-pressed={active === cat} onClick={() => select(cat)} className={tabClass(active === cat)}>
            {categoryConfig[cat].label} <span className="tabular-nums opacity-60">{n}</span>
          </button>
        ))}
      </div>
      <PostList posts={visible} />
    </>
  );
};

export default PostExplorer;
