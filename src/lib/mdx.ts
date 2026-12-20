import { compileMDX } from "next-mdx-remote/rsc";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { mdxComponents } from "@/components/mdx";
import type { Heading } from "@/types/post";
import type { ReactElement } from "react";

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const textOf = (node: HastNode): string =>
  node.type === "text" ? node.value ?? "" : (node.children ?? []).map(textOf).join("");

// Collect headings from the rendered tree so TOC ids always match the ids
// rehype-slug put on the headings (punctuation such as em dashes and quotes
// makes hand-rolled slugs diverge). Must run after rehypeSlug.
const collectHeadings = (headings: Heading[]) => () => (tree: HastNode) => {
  const walk = (node: HastNode) => {
    if (node.type === "element" && node.tagName && /^h[2-4]$/.test(node.tagName)) {
      const id = node.properties?.id;
      if (typeof id === "string") {
        headings.push({ id, text: textOf(node).trim(), level: Number(node.tagName[1]) });
      }
      return;
    }
    node.children?.forEach(walk);
  };
  walk(tree);
};

export const renderMDX = async (
  source: string
): Promise<{ content: ReactElement; headings: Heading[] }> => {
  const headings: Heading[] = [];

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkMath, remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          collectHeadings(headings),
          // not-prose keeps heading anchors out of the prose link color/underline
          [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["not-prose"] } }],
          rehypeKatex,
          [rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: true }],
        ],
      },
    },
  });

  return { content, headings };
};
