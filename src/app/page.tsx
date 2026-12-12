import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import { getAllSeries } from "@/lib/series";
import PostCard from "@/components/blog/PostCard";
import CategoryBadge from "@/components/blog/CategoryBadge";
import TagBadge from "@/components/blog/TagBadge";
import SocialLinks from "@/components/blog/SocialLinks";
import { formatDateShort, formatDateTime } from "@/lib/date";

const HomePage = () => {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 7);
  const series = getAllSeries();

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative pb-12 pt-12 sm:pb-16 sm:pt-20 lg:pt-28 lg:pb-20">
        <div className="grid animate-fade-in-up grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_240px]">
          {/* Left: text */}
          <div>
            <div className="flex items-start gap-4 lg:block">
              <div className="min-w-0 flex-1">
                <p className="mb-4 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                  SeongYeon · AI Engineer
                </p>
                <h1 className="mb-6 text-balance text-[30px] font-extrabold leading-[1.15] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-100">
                  AI 엔지니어 SeongYeon의
                  <br />
                  <span className="text-primary-600 dark:text-primary-400">학습 노트</span>
                </h1>
              </div>
              {/* Mobile-only small avatar */}
              <Image
                src="/images/avatar.png"
                alt=""
                width={64}
                height={64}
                priority
                className="image-pixelated h-16 w-16 shrink-0 rounded-full ring-1 ring-zinc-200/70 lg:hidden dark:ring-zinc-700/70"
              />
            </div>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              LLM · 논문 리뷰 · 프로젝트 회고를 쓰고 공유합니다.
            </p>

            <div className="mt-8">
              <SocialLinks variant="hero" />
            </div>
          </div>

          {/* Right: large avatar — desktop only */}
          <div className="hidden lg:block">
            <Image
              src="/images/avatar.png"
              alt="SeongYeon avatar"
              width={240}
              height={240}
              priority
              className="image-pixelated h-60 w-60 rounded-full ring-1 ring-zinc-200/70 dark:ring-zinc-700/70"
            />
          </div>
        </div>
      </section>

      {/* Latest post */}
      {featuredPost && (
        <section className="mb-14 animate-fade-in-up delay-200 sm:mb-20">
          <article className="group relative rounded-2xl bg-white p-5 shadow-border transition-shadow duration-200 hover:shadow-border-hover sm:p-8 dark:bg-zinc-900">
            <div className="relative z-10 mb-4 flex flex-wrap items-center gap-2">
              <CategoryBadge category={featuredPost.category} />
            </div>
            <h2 className="mb-3 text-balance text-[22px] font-bold leading-tight tracking-tight text-zinc-900 transition-colors group-hover:text-primary-600 sm:mb-4 sm:text-3xl dark:text-zinc-100 dark:group-hover:text-primary-400">
              <Link href={`/blog/${featuredPost.slug}`} className="before:absolute before:inset-0 before:content-['']">
                {featuredPost.title}
              </Link>
            </h2>
            <p className="mb-5 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-600 sm:mb-6 sm:text-base dark:text-zinc-400">
              {featuredPost.summary}
            </p>
            <div className="relative z-10 mb-4 flex flex-wrap gap-1.5 sm:mb-6">
              {featuredPost.tags.slice(0, 3).map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
              {featuredPost.tags.slice(3, 5).map((tag) => (
                <span key={tag} className="hidden sm:inline-flex">
                  <TagBadge tag={tag} />
                </span>
              ))}
            </div>
            {featuredPost.series && (
              <p className="mb-4 text-xs text-zinc-400 dark:text-zinc-500">
                Series · {featuredPost.series}
                {typeof featuredPost.seriesOrder === "number" ? ` · #${featuredPost.seriesOrder}` : ""}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-5 text-sm text-zinc-500 dark:border-zinc-800/60 dark:text-zinc-400">
              <span className="tabular-nums">
                <span className="sm:hidden">{formatDateShort(featuredPost.date)}</span>
                <span className="hidden sm:inline">{formatDateTime(featuredPost.date)}</span>
              </span>
              <span>{featuredPost.readingTime}</span>
            </div>
          </article>
        </section>
      )}

      {/* Series */}
      {series.length > 0 && (
        <section className="mb-14 animate-fade-in-up delay-400 sm:mb-20">
          <div className="mb-6 flex items-center justify-between sm:mb-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Series
            </h2>
            <Link
              href="/series"
              className="rounded-md text-sm font-medium text-zinc-500 transition-[color,scale] duration-150 ease-out-expo hover:text-primary-600 active:scale-[0.96] dark:text-zinc-400 dark:hover:text-primary-400"
            >
              View all →
            </Link>
          </div>
          <div className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6">
            {series.map((s) => (
              <Link
                key={s.name}
                href={`/series/${encodeURIComponent(s.name)}`}
                className="group w-[260px] shrink-0 snap-start rounded-2xl bg-white p-5 shadow-border transition-shadow duration-200 hover:shadow-border-hover sm:w-[280px] sm:p-6 dark:bg-zinc-900"
              >
                <p className="mb-2 text-xs font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                  {s.totalCount} posts
                </p>
                <h3 className="text-balance font-bold text-zinc-900 transition-colors group-hover:text-primary-600 dark:text-zinc-100 dark:group-hover:text-primary-400">
                  {s.name}
                </h3>
                {s.posts[s.posts.length - 1] && (
                  <p className="mt-2 text-pretty text-sm text-zinc-500 dark:text-zinc-400">
                    Latest · {s.posts[s.posts.length - 1].title}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="mb-14 animate-fade-in-up delay-400 sm:mb-20">
          <div className="mb-6 flex items-center justify-between sm:mb-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Recent Posts
            </h2>
            <Link
              href="/blog"
              className="rounded-md text-sm font-medium text-zinc-500 transition-[color,scale] duration-150 ease-out-expo hover:text-primary-600 active:scale-[0.96] dark:text-zinc-400 dark:hover:text-primary-400"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
