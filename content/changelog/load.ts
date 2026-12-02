import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * The public changelog: one markdown file per shipped update in changelog/<YYYY-MM-DD>-<slug>.md.
 * The file name is the route: /changelog/<slug> (the date prefix is dropped). Nothing else needs registering.
 *
 * Frontmatter:
 *   title    required. The outcome for the user, not the feature name ("Post to Instagram from Profaily")
 *   summary  required. One or two sentences; the list card, meta description and social card text
 *   date     required. "2026-12-01", the day it reached production
 *   author   optional. Who shipped or wrote it (default "Solomon Eseme")
 *   tags     optional. Short labels such as New, Improved, Fixed (default New)
 *   draft    optional. true hides the entry from the production build until it's approved
 *
 * Body: the same markdown as a blog post (components/ui/PostMarkdown). Every picture is a real app screenshot
 * or recording in the branded window, kept in /assets/changelog/<slug>/ (make them with `yarn shot` and `yarn clip`).
 * The build fails if a picture is missing, lives elsewhere, has no alt text, or a recording has no .jpg poster.
 */

export type ChangelogEntry = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  author: string;
  tags: string[];
  draft: boolean;
  /** First picture in the body (a recording's poster), for the social card. */
  image?: string;
  body: string;
};

const DIR = path.join(process.cwd(), "changelog");
const TAGS = ["New", "Improved", "Fixed"];

export class ChangelogError extends Error {
  constructor(file: string, message: string) {
    super(`changelog/${file}: ${message}`);
    this.name = "ChangelogError";
  }
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function load(file: string): ChangelogEntry {
  const m = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(file);
  if (!m) throw new ChangelogError(file, "name the file <YYYY-MM-DD>-<slug>.md, lower-case words joined by hyphens");
  const [, fileDate, slug] = m;
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const text = (key: string) => {
    const v = data[key];
    if (typeof v !== "string" || !v.trim()) throw new ChangelogError(file, `"${key}" is required`);
    return v.trim();
  };
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
  if (date !== fileDate) throw new ChangelogError(file, `"date" must be ${fileDate}, the date in the file name, got ${JSON.stringify(data.date)}`);
  const tags = data.tags === undefined ? ["New"] : data.tags;
  if (!Array.isArray(tags) || tags.some((t) => !TAGS.includes(t))) throw new ChangelogError(file, `"tags" must be a list of ${TAGS.join(", ")}`);

  const body = content.trim();
  if (!body) throw new ChangelogError(file, "the body is empty");
  let image: string | undefined;
  for (const [, alt, src] of body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
    if (!alt.trim()) throw new ChangelogError(file, `${src} needs alt text: say what the reader sees`);
    if (!src.startsWith(`/assets/changelog/${slug}/`)) throw new ChangelogError(file, `${src} must be a real app capture in /assets/changelog/${slug}/`);
    if (!fs.existsSync(path.join(process.cwd(), "public", src))) throw new ChangelogError(file, `${src} does not exist`);
    const poster = src.replace(/\.mp4$/, ".jpg");
    if (src.endsWith(".mp4") && !fs.existsSync(path.join(process.cwd(), "public", poster))) {
      throw new ChangelogError(file, `the recording ${src} needs its poster ${poster}: make it with yarn clip`);
    }
    image ??= poster;
  }

  return {
    slug,
    href: `/changelog/${slug}`,
    title: text("title"),
    summary: text("summary"),
    date,
    dateLabel: dateLabel(date),
    author: data.author === undefined ? "Solomon Eseme" : text("author"),
    tags,
    draft: data.draft === true,
    image,
    body,
  };
}

/** Every entry, newest first; drafts left out of production builds. */
export function loadChangelog(): ChangelogEntry[] {
  if (!fs.existsSync(DIR)) return [];
  const all = fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map(load);
  const seen = new Set<string>();
  for (const e of all) {
    if (seen.has(e.slug)) throw new ChangelogError(e.slug, "two entries share this slug");
    seen.add(e.slug);
  }
  const live = process.env.NODE_ENV === "production" ? all.filter((e) => !e.draft) : all;
  return live.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
