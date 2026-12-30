import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CATEGORY_NAMES } from "./categories";
import { headingsOf } from "./headings";
import type { PostContent } from "./types";

/**
 * Posts are markdown files: posts/<slug>.md (the code that reads them is in content/posts), YAML frontmatter then the article body. Every .md file in
 * that folder is a post (the file name is the slug and the route, /blog/<slug>); nothing else needs registering.
 * Sub-folders such as _parked/ are ignored.
 *
 * You write only what a person has to write. Frontmatter:
 *   title          required. Article h1 (<title> appends " | Profaily Blog"); also the index card heading
 *   seoTitle       optional. Used only for search and sharing (<title>, og:title); the page keeps `title`.
 *                  "{year}" in it becomes the year the site is built in, so evergreen guides show the current
 *                  year in search results every January without anyone editing them.
 *   description    required. Lede, meta description, og:description and index card blurb
 *   category       required. One of the topics in ./categories.ts, written exactly. Breadcrumb, meta row, card
 *                  badge; its lower-case form is the blog filter value
 *   datePublished  required. "2026-09-29" (quoted or not); the post's date, newest first on the index
 *   cta            optional. {href, label} for the "Put the workflow to work" card (default: Explore features)
 *   sources        optional. [{href, label}] for "Sources and further reading": the five strongest at most, the platforms' own
 *                  pages first. Keep the full list in research/sources/<slug>.md
 *   related        optional. Slugs of up to three "Keep reading" cards; each must be a real post
 *   featured       optional. true pins the post to the top of the index (otherwise newest first)
 *   author         optional. Named author for a first-person post (byline, Article JSON-LD as a Person);
 *                  without it both say "Profaily Editorial"
 *   sourcesChecked optional. Text date the sources were checked, e.g. "November 6, 2026"
 *   faq            optional. [{q, a}] copied word for word from the body's FAQ; adds FAQPage JSON-LD
 *   cover          optional. The words on the cover, one phrase in [brackets] goes on the mint block (default: title)
 *   coverShot      optional. The app capture in public/assets/app shown on the cover (default: the composer)
 *   coverImage     written by `yarn cover <slug>`, which draws the cover from the two fields above. Never by hand
 *   url            optional. "/compare/<name>" puts the article at that address instead of /blog/<slug> (a comparison
 *                  page). /blog/<slug> then redirects there. Images still live in /assets/blog/<slug>/
 *   draft          optional. true hides the post from the production build; `yarn dev` still shows it.
 *                  A draft may go without its cover until `yarn cover <slug>` has drawn it
 *
 * Computed from the body, never written by hand: the "In this guide" list (the ## headings), the read time
 * ("7 min read") and the date label ("September 29, 2026"). Old posts that still carry slug, toc, readTime or
 * dateLabel are fine: those fields are ignored.
 *
 * Body: GitHub-flavoured markdown rendered by components/ui/PostMarkdown.tsx (no raw HTML).
 *  ## Heading              h2; gets an id from its text (see ./headings.ts)
 *  ## Heading {#my-id}     h2 with that exact id, when a link into the article must stay stable
 *  > **Label:** text       callout box (a blockquote is always rendered as the callout)
 *  | a | b |               table, styled as the article table
 *  [text](https://…)       external links open in a new tab; /paths stay plain links
 *  ![alt](/assets/blog/<slug>/<name>.jpg)
 *                          a real app screenshot in the branded window, made with `yarn shot` (see scripts/shot.ts).
 *  ![alt](/assets/blog/<slug>/<name>.mp4)
 *                          a real screen recording in the same window, made with `yarn clip`; plays muted on a loop.
 *                          The build fails if an image is outside /assets/blog/<slug>/, missing, or has no alt text.
 */

const POSTS_DIR = path.join(process.cwd(), "posts");
const WORDS_PER_MINUTE = 220;
/** Readers get the strongest few, not every page that was read. */
const MAX_SOURCES = 5;
const DEFAULT_CTA = { href: "/features", label: "Explore features" };
/** The only remote image a post may use: Profaily's own listing badge on Glama. */
const PROFAILY_BADGE_PREFIX = "https://glama.ai/mcp/connectors/com.useprofaily.mcp/";

/** A mistake in a post file, named so the fix is obvious: file, field, what was expected. */
export class PostError extends Error {
  constructor(file: string, message: string) {
    super(`posts/${file}: ${message}`);
    this.name = "PostError";
  }
}

/** "{year}" in a title is replaced with the year the site is built in. Every deploy rebuilds, so it rolls over on its own. */
export const withYear = (s: string): string => s.replace(/\{year\}/g, String(new Date().getFullYear()));

const text = (file: string, data: Record<string, unknown>, key: string): string => {
  const v = data[key];
  if (typeof v !== "string" || !v.trim()) throw new PostError(file, `"${key}" is required (a non-empty text value)`);
  return v.trim();
};

/** YAML turns an unquoted 2026-09-29 into a Date and leaves a quoted one as text; both are accepted. */
function dateOf(file: string, v: unknown): string {
  const iso = v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "string" ? v.trim() : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(Date.parse(`${iso}T00:00:00Z`))) {
    throw new PostError(file, `"datePublished" must be a date like 2026-09-29, got ${JSON.stringify(v)}`);
  }
  return iso;
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function readTime(body: string): string {
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`|[\]()-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`;
}

/** Where the article lives: /blog/<slug>, or the "/compare/<name>" its frontmatter `url` names. */
function hrefOf(file: string, slug: string, url: unknown): string {
  if (url === undefined) return `/blog/${slug}`;
  if (typeof url !== "string" || !/^\/compare\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url)) {
    throw new PostError(file, `"url" must look like /compare/metricool-alternative, got ${JSON.stringify(url)}`);
  }
  return url;
}

function links(file: string, data: Record<string, unknown>, key: string): { href: string; label: string }[] {
  const v = data[key];
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new PostError(file, `"${key}" must be a list of { href, label }`);
  return v.map((item, i) => {
    const o = item as { href?: unknown; label?: unknown };
    if (typeof o?.href !== "string" || typeof o?.label !== "string" || !o.href || !o.label) {
      throw new PostError(file, `"${key}" item ${i + 1} needs both href and label`);
    }
    return { href: o.href, label: o.label };
  });
}

export function loadPost(slug: string): PostContent {
  const file = `${slug}.md`;
  const full = path.join(POSTS_DIR, file);
  if (!fs.existsSync(full)) throw new PostError(file, "no such file");
  const { data, content } = matter(fs.readFileSync(full, "utf8"));
  if (data.slug !== undefined && data.slug !== slug) throw new PostError(file, `frontmatter slug "${data.slug}" must match the file name "${slug}"`);

  const body = content.trim();
  if (!body) throw new PostError(file, "the article body is empty");
  for (const [, alt, src] of body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
    if (!alt.trim()) throw new PostError(file, `the image ${src} needs alt text: say what the reader should see`);
    if (src.startsWith(PROFAILY_BADGE_PREFIX)) continue; // Profaily's own live badge on Glama: a score that updates, so it can't be a local copy
    if (!src.startsWith(`/assets/blog/${slug}/`)) {
      throw new PostError(file, `the image ${src} must be a framed app screenshot or recording in /assets/blog/${slug}/: make it with yarn shot or yarn clip`);
    }
    if (!fs.existsSync(path.join(process.cwd(), "public", src.split("?")[0]))) throw new PostError(file, `the image ${src} does not exist`);
    if (/\.mp4$/.test(src) && !fs.existsSync(path.join(process.cwd(), "public", src.replace(/\.mp4$/, ".jpg")))) {
      throw new PostError(file, `the recording ${src} needs its poster next to it, with the same name ending in .jpg: make it with yarn clip`);
    }
  }
  const sources = links(file, data, "sources");
  if (sources.length > MAX_SOURCES) {
    throw new PostError(file, `"sources" lists ${sources.length}: keep the ${MAX_SOURCES} strongest and move the full list to research/sources/${slug}.md`);
  }
  const datePublished = dateOf(file, data.datePublished);
  const cta = data.cta === undefined ? DEFAULT_CTA : links(file, { cta: [data.cta] }, "cta")[0];
  const related = data.related === undefined ? [] : data.related;
  if (!Array.isArray(related) || related.some((r) => typeof r !== "string")) throw new PostError(file, `"related" must be a list of post slugs`);

  const optText = (key: string) => (data[key] === undefined ? undefined : text(file, data, key));
  const faq = data.faq === undefined ? undefined : Array.isArray(data.faq) ? data.faq : null;
  if (faq === null || faq?.some((f) => typeof f?.q !== "string" || typeof f?.a !== "string")) {
    throw new PostError(file, `"faq" must be a list of { q, a }`);
  }

  const coverImage = data.coverImage === undefined ? `/assets/blog-featured-${slug}.jpg` : text(file, data, "coverImage");
  // A draft may wait for its cover: production leaves drafts out, so only a live post needs one.
  if (data.draft !== true && !fs.existsSync(path.join(process.cwd(), "public", coverImage.split("?")[0]))) {
    throw new PostError(file, `the cover ${coverImage.split("?")[0]} does not exist yet: run yarn cover ${slug}`);
  }

  const category = text(file, data, "category");
  if (!CATEGORY_NAMES.includes(category)) {
    throw new PostError(file, `"category" must be one of ${CATEGORY_NAMES.map((c) => JSON.stringify(c)).join(", ")} (see content/posts/categories.ts), got ${JSON.stringify(category)}`);
  }

  return {
    slug,
    href: hrefOf(file, slug, data.url),
    category,
    title: text(file, data, "title"),
    seoTitle: data.seoTitle === undefined ? undefined : withYear(text(file, data, "seoTitle")),
    description: text(file, data, "description"),
    readTime: readTime(body),
    datePublished,
    dateLabel: dateLabel(datePublished),
    toc: headingsOf(body),
    cta,
    sources,
    related: related as string[],
    author: optText("author"),
    sourcesChecked: optText("sourcesChecked"),
    faq,
    coverImage,
    featured: data.featured === true,
    draft: data.draft === true,
    body,
  };
}

/** Every post in posts/, ready for the blog: drafts left out of production, featured first, then newest first. */
export function loadAllPosts(): PostContent[] {
  const slugs = fs
    .readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => e.name.slice(0, -3));
  const all = slugs.map(loadPost);
  const known = new Set(all.map((p) => p.slug));
  for (const p of all) {
    for (const r of p.related) {
      if (r === p.slug) throw new PostError(`${p.slug}.md`, `"related" lists the post itself`);
      if (!known.has(r)) throw new PostError(`${p.slug}.md`, `"related" has "${r}", which is not a post in posts/`);
    }
  }
  const live = process.env.NODE_ENV === "production" ? all.filter((p) => !p.draft) : all;
  return live.sort((a, b) => Number(b.featured) - Number(a.featured) || b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug));
}
