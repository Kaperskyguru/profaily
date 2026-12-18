/**
 * A blog post as the template consumes it: the frontmatter fields plus the markdown `body`.
 * Posts are authored as posts/<slug>.md; the frontmatter is documented in ./load.ts, which fills in the
 * computed fields (toc, readTime, dateLabel).
 * Everything else on a blog article is shared template markup, see
 * components/templates/ArticlePage.tsx, which renders `body` through components/ui/PostMarkdown.tsx.
 */
export type PostContent = {
  slug: string;
  /** The article's address: /blog/<slug>, or /compare/<name> when its frontmatter sets `url`. */
  href: string;
  category: string;
  title: string;
  /** Search and share title (<title>, og:title), with {year} filled in. Falls back to `title`. */
  seoTitle?: string;
  description: string;
  readTime: string;
  datePublished: string;
  dateLabel: string;
  toc: { id: string; label: string }[];
  cta: { href: string; label: string };
  sources: { href: string; label: string }[];
  related: string[];
  /** Optional: a named author for a first-person post (byline and Article JSON-LD). Defaults to "Profaily Editorial". */
  author?: string;
  /** Optional: the date the sources were checked, as shown above the sources list. */
  sourcesChecked?: string;
  /** Optional: the post's FAQ, copied word for word from its body; drives the FAQPage JSON-LD. */
  faq?: { q: string; a: string }[];
  /** Pinned to the top of the blog index. */
  /** The cover image URL (written into the frontmatter by `yarn cover`, with a ?v= hash so a new cover is never served stale). */
  coverImage: string;
  featured: boolean;
  /** Left out of the production build. */
  draft: boolean;
  body: string;
};
