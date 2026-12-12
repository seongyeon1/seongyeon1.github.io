import { getAllPosts } from "./posts";

export const getAllTags = (): Map<string, number> => {
  const tags = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    }
  }
  return tags;
};

export const getTagList = (): { tag: string; count: number }[] => {
  const tags = getAllTags();
  return Array.from(tags.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
};

// Canonical tag vocabulary, grouped by topic. New posts should pick tags from
// here (docs/content-guide.md); anything else lands in the "기타" group.
export const TAG_GROUPS: { topic: string; tags: string[] }[] = [
  { topic: "에이전트", tags: ["agent", "coding-agent", "agent-memory", "harness", "tool-use", "MCP", "multi-agent", "agent-skills", "context-engineering"] },
  { topic: "평가 · 보안", tags: ["evaluation", "benchmark", "security", "calibration"] },
  { topic: "검색 · RAG", tags: ["RAG", "retrieval", "embedding", "reranking", "data-curation"] },
  { topic: "LLM · 모델", tags: ["LLM", "transformer", "MoE", "long-context", "reasoning", "prompt-engineering", "training", "inference", "multimodal", "probing", "routing", "deep-learning", "NLP"] },
  { topic: "엔지니어링", tags: ["ai-engineering", "architecture", "developer-tools", "knowledge-management", "career"] },
  { topic: "백엔드 · 인프라", tags: ["backend", "infrastructure", "deployment", "observability", "network"] },
  { topic: "개발 기초", tags: ["git", "github", "linux", "python", "markdown", "blog", "portfolio"] },
];

export const getTagGroups = (): { topic: string; tags: { tag: string; count: number }[] }[] => {
  const counts = getAllTags();
  const known = new Set(TAG_GROUPS.flatMap((g) => g.tags));
  const groups = TAG_GROUPS.map((g) => ({
    topic: g.topic,
    tags: g.tags.filter((t) => counts.has(t)).map((tag) => ({ tag, count: counts.get(tag)! })),
  }));
  const other = getTagList().filter((t) => !known.has(t.tag));
  if (other.length > 0) groups.push({ topic: "기타", tags: other });
  return groups.filter((g) => g.tags.length > 0);
};
