import Link from "next/link";
import type { Category } from "@/types/post";
import { formatDateShort, formatDateTime } from "@/lib/date";
import CategoryBadge from "./CategoryBadge";

export type PostListItem = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: Category;
};

// Compact archive rows grouped by year — scales to hundreds of posts where cards don't.
const PostList = ({ posts }: { posts: PostListItem[] }) => {
  const years = new Map<string, PostListItem[]>();
  for (const post of posts) {
    // date may arrive as a Date (unquoted YAML); formatDateTime handles both, in KST
    const year = formatDateTime(post.date).slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }

  return (
    <div className="space-y-10">
      {[...years].map(([year, items]) => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <h2
            id={`year-${year}`}
            className="mb-2 flex items-baseline gap-2 border-b border-zinc-200/70 pb-2 text-sm font-semibold tabular-nums text-zinc-900 dark:border-zinc-800 dark:text-zinc-100"
          >
            {year}
            <span className="text-xs font-normal tabular-nums text-zinc-400 dark:text-zinc-500">{items.length}</span>
          </h2>
          <ul>
            {items.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group -mx-3 grid grid-cols-[3rem_1fr] gap-x-3 rounded-lg px-3 py-3 transition-colors duration-150 hover:bg-zinc-100/70 sm:grid-cols-[3.5rem_1fr_auto] dark:hover:bg-zinc-900"
                >
                  <time dateTime={post.date} className="pt-0.5 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {formatDateShort(post.date)}
                  </time>
                  <div className="min-w-0">
                    <p className="text-pretty font-semibold leading-snug text-zinc-900 transition-colors group-hover:text-primary-600 dark:text-zinc-100 dark:group-hover:text-primary-400">
                      {post.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-sm text-zinc-500 dark:text-zinc-400">{post.summary}</p>
                    <span className="mt-2 inline-block sm:hidden">
                      <CategoryBadge category={post.category} />
                    </span>
                  </div>
                  <span className="hidden self-start pt-0.5 sm:block">
                    <CategoryBadge category={post.category} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default PostList;
