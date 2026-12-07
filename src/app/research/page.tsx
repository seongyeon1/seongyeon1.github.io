import Link from "next/link";
import type { Metadata } from "next";
import { getPostsByCategory } from "@/lib/posts";
import PostCard from "@/components/blog/PostCard";

export const metadata: Metadata = {
  title: "연구 테마",
  description: "관련 논문을 연구 질문별로 묶고, 원문 근거와 실험 설계를 연결합니다.",
};

export default function ResearchPage() {
  const posts = getPostsByCategory("research");
  const themes = Array.from(new Set(posts.map((post) => post.series ?? "기타 연구")));
  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">연구 테마</h1>
      <p className="mb-10 text-zinc-500 dark:text-zinc-400">
        논문을 따로 읽는 데서 끝내지 않고, 하나의 연구 질문으로 연결합니다. 원문 근거 · 한계 · 다음 실험을 함께 정리합니다.
      </p>
      {themes.map((theme) => {
        const articles = posts.filter((post) => (post.series ?? "기타 연구") === theme)
          .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
        const overview = articles.find((post) => post.seriesOrder === 0);
        return (
          <section key={theme} className="mb-12">
            <h2 className="mb-2 text-2xl font-bold">{theme}</h2>
            <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">{articles.length}개 글 · 개요부터 순서대로 읽을 수 있습니다.</p>
            {overview && <Link href={`/blog/${overview.slug}/`} className="mb-6 inline-block font-semibold text-primary-600 dark:text-primary-400">연구 지도부터 읽기 →</Link>}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {articles.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          </section>
        );
      })}
      {posts.length === 0 && <p>아직 등록된 연구 테마가 없습니다.</p>}
    </div>
  );
}
