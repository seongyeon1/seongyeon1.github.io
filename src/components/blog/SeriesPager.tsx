import Link from "next/link";
import type { Post } from "@/types/post";

const SeriesPager = ({
  series,
  currentSlug,
  posts,
}: {
  series: string;
  currentSlug: string;
  posts: Post[];
}) => {
  const index = posts.findIndex((post) => post.slug === currentSlug);
  if (index === -1) return null;

  const prev = index > 0 ? posts[index - 1] : undefined;
  const next = index < posts.length - 1 ? posts[index + 1] : undefined;
  if (!prev && !next) return null;

  const cardClass =
    "group flex min-w-0 flex-col gap-1 rounded-2xl bg-zinc-50 px-5 py-4 shadow-border transition-[background-color] duration-150 ease-out-expo hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800/60";

  return (
    <nav aria-label={`${series} 시리즈 이전·다음 글`} className="mt-12">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
        {series} · {index + 1}/{posts.length}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/blog/${prev.slug}`} className={cardClass}>
            <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">← 이전 글</span>
            <span className="text-pretty text-sm font-semibold text-zinc-800 group-hover:text-primary-600 dark:text-zinc-200 dark:group-hover:text-primary-400">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" aria-hidden="true" />
        )}
        {next && (
          <Link href={`/blog/${next.slug}`} className={`${cardClass} sm:text-right`}>
            <span className="text-xs font-medium text-primary-600 dark:text-primary-400">다음 글 →</span>
            <span className="text-pretty text-sm font-semibold text-zinc-800 group-hover:text-primary-600 dark:text-zinc-200 dark:group-hover:text-primary-400">
              {next.title}
            </span>
          </Link>
        )}
      </div>
      <Link
        href={`/series/${encodeURIComponent(series)}`}
        className="mt-3 inline-block text-xs font-medium text-zinc-500 transition-colors duration-150 hover:text-primary-600 dark:text-zinc-400 dark:hover:text-primary-400"
      >
        시리즈 전체 보기
      </Link>
    </nav>
  );
};

export default SeriesPager;
