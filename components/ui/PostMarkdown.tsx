import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Element, ElementContent, Root } from "hast";
import { EXPLICIT_ID, idMaker } from "@/content/posts/headings";

/**
 * Renders a post's markdown body as the exact markup the article CSS expects:
 *  - `## Heading {#id}` becomes <h2 id="id">Heading</h2>; a heading with no {#id} gets one from its text (same rule as the "In this guide" list)
 *  - a blockquote becomes <div class="article-callout"> holding its first paragraph's inline content
 *  - a table is wrapped as div.table-wrap.article-table-wrap > table.article-table (the shared table primitive)
 *  - http(s) links open in a new tab (target + rel); internal links stay plain
 *  - `[label](url "button")` becomes the mint button, and stays in the same tab like every other sign-up button
 *  - top-level blocks are separated by a single " " text node, and no whitespace nodes are emitted
 *    inside lists and tables (the template previously did the same with hand-written JSX)
 */

const isWhitespace = (n: ElementContent) => n.type === "text" && /^\s*$/.test(n.value);
const BLOCK_PARENTS = new Set(["ul", "ol", "table", "thead", "tbody", "tr"]);

function transform(node: Element, nextId: (text: string) => string): Element {
  node.children = node.children.map((child) => {
    if (child.type === "text") return { ...child, value: child.value.replace(/\n/g, " ") };
    return child.type === "element" ? transform(child, nextId) : child;
  });
  if (BLOCK_PARENTS.has(node.tagName)) node.children = node.children.filter((c) => !isWhitespace(c));

  if (node.tagName === "h2") {
    const last = node.children[node.children.length - 1];
    const m = last?.type === "text" ? EXPLICIT_ID.exec(last.value) : null;
    if (last?.type === "text" && m) {
      last.value = last.value.slice(0, m.index);
      node.properties = { ...node.properties, id: m[1] };
    } else {
      node.properties = { ...node.properties, id: nextId(plain(node)) };
    }
  }
  if (node.tagName === "a" && node.properties?.title === "button") {
    const { title: _title, ...rest } = node.properties;
    node.properties = { ...rest, className: ["btn", "btn-mint"] };
  } else if (node.tagName === "a" && /^https?:\/\//.test(String(node.properties?.href))) {
    node.properties = { ...node.properties, target: "_blank", rel: ["noopener", "noreferrer"] };
  }
  // A screen recording: `![what it shows](/assets/help/<slug>/flow.mp4)` plays silently on a loop, like a GIF,
  // with the same-named .jpg as its poster (the help loader checks both files exist).
  if (node.tagName === "img" && /\.mp4$/.test(String(node.properties?.src))) {
    const src = String(node.properties.src);
    return {
      type: "element",
      tagName: "video",
      properties: {
        src, poster: src.replace(/\.mp4$/, ".jpg"), autoPlay: true, muted: true, loop: true, playsInline: true,
        preload: "metadata", ariaLabel: String(node.properties.alt ?? ""), className: ["article-video"],
      },
      children: [],
    };
  }
  if (node.tagName === "blockquote") {
    const para = node.children.find((c): c is Element => c.type === "element" && c.tagName === "p");
    return { type: "element", tagName: "div", properties: { className: ["article-callout"] }, children: para?.children ?? [] };
  }
  if (node.tagName === "table") {
    node.properties = { ...node.properties, className: ["article-table"] };
    return { type: "element", tagName: "div", properties: { className: ["table-wrap", "article-table-wrap"] }, children: [node] };
  }
  return node;
}

function plain(node: Element): string {
  return node.children.map((c) => (c.type === "text" ? c.value : c.type === "element" ? plain(c) : "")).join("");
}

function rehypeArticle() {
  return (tree: Root) => {
    const nextId = idMaker();
    const blocks = tree.children
      .filter((c): c is Element => c.type === "element")
      .map((b) => transform(b, nextId));
    tree.children = blocks.flatMap((b, i): ElementContent[] => (i ? [{ type: "text", value: " " }, b] : [b]));
  };
}

export function PostMarkdown({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeArticle]}>
      {children}
    </Markdown>
  );
}
