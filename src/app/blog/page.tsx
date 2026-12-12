import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostExplorer from "@/components/blog/PostExplorer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "All blog posts",
};

const BlogPage = () => {
  // Only what the list renders — keeps post bodies out of the client bundle.
  const posts = getAllPosts().map(({ slug, title, summary, date, category }) => ({ slug, title, summary, date, category }));

  return (
    <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <h1 className="mb-2 text-balance text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            All Posts
          </h1>
          <p className="text-pretty text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums">{posts.length}</span>개의 글 · 형식별로 거르거나, 주제와 시리즈로 찾아보세요.
          </p>
        </div>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/tags" className="text-zinc-500 transition-colors hover:text-primary-600 dark:text-zinc-400 dark:hover:text-primary-400">
            주제별 →
          </Link>
          <Link href="/series" className="text-zinc-500 transition-colors hover:text-primary-600 dark:text-zinc-400 dark:hover:text-primary-400">
            시리즈별 →
          </Link>
        </div>
      </div>

      {posts.length > 0 ? (
        <PostExplorer posts={posts} />
      ) : (
        <p className="py-20 text-center text-zinc-500 dark:text-zinc-400">No posts yet.</p>
      )}
    </div>
  );
};

export default BlogPage;
