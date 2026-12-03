import "@/app/styles/blog.css";
import "@/app/styles/changelog.css";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ChangelogItem } from "@/components/templates/ChangelogEntry";
import { OgUrl } from "@/components/ui/OgUrl";
import { changelog } from "@/content/changelog";
import { ORIGIN, pageMetadata } from "@/lib/metadata";

const meta = {
  title: "Changelog: what's new in Profaily",
  description: "Every update to Profaily as it ships, shown in the real app: new channels, new ways to post short-form video, fixes and improvements.",
  path: "/changelog",
};

export const metadata = pageMetadata(meta);

export default function Page() {
  const [latest] = changelog;
  return (
    <PageShell>
      <OgUrl path={meta.path} title={meta.title} description={meta.description} image={latest?.image ? `${ORIGIN}${latest.image}` : undefined} />
      <main className="pg-blog pg-article pg-changelog">
        <PageHero
          solo
          crumbs={[{ label: "Changelog" }]}
          title="What's new in Profaily"
          lede="Every update as it ships, shown in the real app."
          primary={null}
        />
        <section className="section tight" aria-label="Updates">
          <div className="wrap cl-list">
            {changelog.length === 0 && <p className="lead">The first updates are on the way.</p>}
            {changelog.map((e) => <ChangelogItem key={e.slug} entry={e} link />)}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
