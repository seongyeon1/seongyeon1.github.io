import Link from "next/link";
import { getTagGroups } from "@/lib/tags";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tags",
  description: "Posts by topic",
};

const TagsPage = () => {
  const groups = getTagGroups();

  return (
    <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-8 sm:mb-10">
        <h1 className="mb-2 text-balance text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
          주제별 보기
        </h1>
        <p className="text-pretty text-zinc-500 dark:text-zinc-400">태그를 주제로 묶었습니다. 숫자는 글 수입니다.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {groups.map((g) => (
          <section key={g.topic} className="rounded-2xl bg-white p-5 shadow-border sm:p-6 dark:bg-zinc-900">
            <h2 className="mb-4 text-base font-bold text-zinc-900 dark:text-zinc-100">{g.topic}</h2>
            <ul className="flex flex-wrap gap-2">
              {g.tags.map(({ tag, count }) => (
                <li key={tag}>
                  <Link
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600 transition-[color,background-color,scale] duration-150 ease-out-expo hover:bg-primary-50 hover:text-primary-600 active:scale-[0.96] dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
                  >
                    #{tag}
                    <span className="text-xs tabular-nums text-zinc-400 dark:text-zinc-500">{count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

export default TagsPage;
