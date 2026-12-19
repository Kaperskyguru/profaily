import "@/app/styles/blog.css";
import { PageShell } from "@/components/layout/PageShell";
import { Crumbs } from "@/components/sections/shared/Crumbs";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { Arrow } from "@/components/ui/Glyph";
import { ArticleToc } from "@/components/behavior/ArticleToc";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostMarkdown } from "@/components/ui/PostMarkdown";
import { OgUrl } from "@/components/ui/OgUrl";
import { postList, posts, type PostContent } from "@/content/posts";
import { faqJsonLd } from "@/content/comparisons";
import { ORIGIN } from "@/lib/metadata";
import { links } from "@/lib/links";
import { channels } from "@/content/channels";

const NEXT_CUSTOMERS = [
  { name: "FastApply", src: "/assets/customer-logos/fastapply-mark.png", cls: "flat" },
  { name: "ApplyScout", src: "/assets/customer-logos/applyscout.svg", cls: undefined },
  { name: "Mastering Backend", src: "/assets/customer-logos/mastering-backend.png", cls: "fill" },
  { name: "Droomwork", src: "/assets/customer-logos/droomwork-mark.svg", cls: undefined },
];

/** A comparison page lives under /compare, every other article under /blog. */
export const isComparison = (post: PostContent) => post.href.startsWith("/compare/");

export const articleTitle = (post: PostContent) => `${post.seoTitle ?? post.title} | ${isComparison(post) ? "Profaily" : "Profaily Blog"}`;

/** The post's cover, made by `yarn cover <slug>` (see scripts/cover.ts). */
export const postCover = (post: PostContent) => post.coverImage;

/** Category (or the byline on the article header, where the pill already names the category), date and read time. */
export function PostMeta({ post, byline, short }: { post: PostContent; byline?: boolean; short?: boolean }) {
  const date = short
    ? new Date(`${post.datePublished}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    : post.dateLabel;
  return (
    <p className="bl-meta">
      {byline ? <span>{post.author ?? "Profaily Editorial"}</span> : <span className="bl-cat">{post.category}</span>}
      <time dateTime={post.datePublished}>{date}</time>
      <span>{post.readTime}</span>
    </p>
  );
}

/** A post card for the blog index and the related-posts row. The whole card is one link. */
export function PostCard({ post, heading = "h3" }: { post: PostContent; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <article className="blog-card" data-category={post.category.toLowerCase()}>
      <a className="bl-card" href={post.href}>
        <img src={postCover(post)} alt="" width={1200} height={630} loading="lazy" decoding="async" />
        <div className="bl-card-copy">
          <H>{post.title}</H>
          <p>{post.description}</p>
          <PostMeta post={post} short />
        </div>
      </a>
    </article>
  );
}

export function ArticlePage({ post }: { post: PostContent }) {
  const cover = postCover(post);
  const compare = isComparison(post);
  const related = post.related.filter((s) => posts[s]).map((s) => posts[s]);
  // A comparison is followed by other comparisons first, then guides; a guide only by other guides.
  const pool = compare ? [...postList.filter(isComparison), ...postList.filter((p) => !isComparison(p))] : postList.filter((p) => !isComparison(p));
  for (const p of pool) {
    if (related.length >= 3) break;
    if (p.slug !== post.slug && !related.includes(p)) related.push(p);
  }

  return (
    <PageShell>
      <OgUrl
        path={post.href}
        type="article"
        title={articleTitle(post)}
        description={post.description}
        image={ORIGIN + cover}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          image: [ORIGIN + cover],
          datePublished: post.datePublished,
          dateModified: post.datePublished,
          mainEntityOfPage: `${ORIGIN}${post.href}`,
          author: post.author ? { "@type": "Person", name: post.author } : { "@type": "Organization", name: "Profaily Editorial" },
          publisher: { "@type": "Organization", name: "Profaily" },
        }}
      />
      {post.faq?.length ? <JsonLd data={faqJsonLd(post.faq)} /> : null}
      <main className="pg-blog pg-article">
        <header className="page-hero has-grid ar-hero">
          <div className="wrap ar-head">
            <Crumbs items={isComparison(post) ? [{ href: "/compare", label: "Compare" }, { label: post.title.split(": ").pop() ?? post.title }] : [{ href: "/blog", label: "Blog" }, { label: post.category }]} />
            <h1>{post.title}</h1>
            <p className="lead">{post.description}</p>
            <PostMeta post={post} byline />
          </div>
          <div className="wrap ar-cover">
            <img src={cover} alt={`Cover image: ${post.title}`} width={1200} height={630} loading="eager" fetchPriority="high" />
          </div>
        </header>

        <div className="wrap ar-layout">
          <article className="ar-body">
            <div className="ar-prose">
              <PostMarkdown>{post.body}</PostMarkdown>
            </div>

            <section className="ar-next" aria-labelledby="ar-next-title">
              <span className="ar-next-logo"><img src="/icon-on-dark.svg" alt="Profaily" width="38" height="38" /></span>
              <h2 id="ar-next-title">Upload, schedule, publish your next videos with Profaily, or let your AI agent do it.</h2>
              <a className="btn btn-mint" href={links.register}>Try Profaily free <Arrow /></a>
              <div className="ar-next-proof">
                <span>Join other businesses</span>
                <ul aria-label="Businesses using Profaily">
                  {NEXT_CUSTOMERS.map((c) => (
                    <li key={c.name} title={c.name}><img src={c.src} alt="" className={c.cls} loading="lazy" /></li>
                  ))}
                </ul>
              </div>
            </section>

            {post.sources.length > 0 && (
            <section className="ar-sources" aria-labelledby="ar-sources-title">
              <h2 id="ar-sources-title">Sources and further reading</h2>
              <p>Platform behavior and definitions can change. These primary references were checked on {post.sourcesChecked ?? "September 29, 2026"}.</p>
              <ul>
                {post.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ))}
              </ul>
            </section>
            )}
          </article>

          <div className="ar-rail">
            <nav className="ar-toc" aria-labelledby="ar-toc-title">
              <h2 id="ar-toc-title">{compare ? "On this page" : "In this guide"}</h2>
              <ArticleToc items={post.toc} />
            </nav>
            <aside className="ar-trial" aria-labelledby="ar-trial-title">
              <div className="ar-trial-card">
              <img src="/assets/profaily-mark-white.svg" alt="" width={32} height={32} className="ar-trial-mark" />
              <h2 id="ar-trial-title">Try Profaily free for 14 days</h2>
              <p>Plan and publish one video across {channels}, then follow each platform's status from one workspace.</p>
              <a className="btn btn-mint btn-block" href={links.register}>Start 14-day free trial <Arrow /></a>
              </div>
            </aside>
          </div>
        </div>

        {related.length > 0 && (
        <section className="section tight" aria-labelledby="ar-related-title">
          <div className="wrap">
            <div className="bl-head">
              <h2 id="ar-related-title">{compare ? "Read next" : "Keep reading"}</h2>
              {compare ? <a className="more-link" href="/compare">All comparisons <Arrow /></a> : <a className="more-link" href="/blog">All guides <Arrow /></a>}
            </div>
            <div className="grid-3 bl-grid">
              {related.slice(0, 3).map((p) => <PostCard post={p} key={p.slug} />)}
            </div>
          </div>
        </section>
        )}

        <CtaBand
          heading="Run video marketing from one place"
          lede={`Join other businesses growing on ${channels}. Plan your videos with AI, publish consistently and grow faster.`}
        />
      </main>
    </PageShell>
  );
}
