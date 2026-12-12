import type { Category } from "@/types/post";

export const categoryConfig: Record<Category, { label: string }> = {
  research: { label: "연구 테마" },
  concept: { label: "개념" },
  guide: { label: "가이드" },
  "paper-review": { label: "논문 리뷰" },
  project: { label: "프로젝트" },
  tool: { label: "도구" },
  basics: { label: "개발 기초" },
};

// One neutral style: the label tells formats apart, seven hues only added noise.
const CategoryBadge = ({ category }: { category: Category }) => (
  <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
    {categoryConfig[category].label}
  </span>
);

export default CategoryBadge;
