import { PostMarkdown } from "@/components/ui/PostMarkdown";
import type { ChangelogEntry } from "@/content/changelog";

/** One update: date on the left rail, then title, tags, author and the body with its real screenshots. */
export function ChangelogItem({ entry, link }: { entry: ChangelogEntry; link?: boolean }) {
  const Heading = link ? "h2" : "h1";
  return (
    <article className="cl-entry" id={entry.slug}>
      <div className="cl-rail">
        <time dateTime={entry.date}>{entry.dateLabel}</time>
      </div>
      <div className="cl-main">
        <p className="cl-tags">
          {entry.tags.map((t) => <span key={t} className={`cl-tag cl-tag-${t.toLowerCase()}`}>{t}</span>)}
          {entry.draft && <span className="cl-tag cl-tag-draft">Draft</span>}
        </p>
        <Heading className="cl-title">{link ? <a href={entry.href}>{entry.title}</a> : entry.title}</Heading>
        <p className="cl-by">By {entry.author}</p>
        <div className="ar-prose cl-prose">
          <PostMarkdown>{entry.body}</PostMarkdown>
        </div>
      </div>
    </article>
  );
}
