import "@/app/styles/blog.css";
import "@/app/styles/changelog.css";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { Crumbs } from "@/components/sections/shared/Crumbs";
import { ChangelogItem } from "@/components/templates/ChangelogEntry";
import { Arrow } from "@/components/ui/Glyph";
import { OgUrl } from "@/components/ui/OgUrl";
import { changelog, changelogEntries } from "@/content/changelog";
import { ORIGIN, pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

function find(slug: string) {
  if (!Object.hasOwn(changelogEntries, slug)) notFound();
  return changelogEntries[slug];
}

export function generateStaticParams() {
  return changelog.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params) {
  const e = find((await params).slug);
  return pageMetadata({ title: `${e.title} | Profaily changelog`, description: e.summary, path: e.href });
}

export default async function Page({ params }: Params) {
  const e = find((await params).slug);
  return (
    <PageShell>
      <OgUrl path={e.href} type="article" title={e.title} description={e.summary} image={e.image ? `${ORIGIN}${e.image}` : undefined} />
      <Crumbs items={[{ href: "/changelog", label: "Changelog" }, { label: e.title }]} />
      <main className="pg-blog pg-article pg-changelog">
        <section className="section cl-single">
          <div className="wrap cl-list">
            <a className="cl-back" href="/changelog">All updates</a>
            <ChangelogItem entry={e} />
            <p><a className="more-link" href="/changelog">See every update <Arrow /></a></p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
