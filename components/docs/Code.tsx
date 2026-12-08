import type { ReactNode } from "react";
import { LANGUAGES, samples, type Request } from "@/lib/api-docs";

/** Strings, keys, numbers and literals of a JSON text, coloured. Anything else is left as written. */
const paint = (json: string): ReactNode[] =>
  json.split(/("(?:\\.|[^"\\])*"\s*:?|\btrue\b|\bfalse\b|\bnull\b|-?\b\d+(?:\.\d+)?\b)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    const kind = part.startsWith('"') ? (part.trimEnd().endsWith(":") ? "k" : "s") : "n";
    return <span className={`t-${kind}`} key={i}>{part}</span>;
  });

function Panel({ title, children, tools }: { title: ReactNode; children: ReactNode; tools?: ReactNode }) {
  return (
    <figure className="d-code">
      <figcaption>
        <span className="d-code-title">{title}</span>
        {tools}
        <button type="button" className="d-code-copy" data-copy>Copy</button>
      </figcaption>
      {children}
    </figure>
  );
}

export function Code({ title, code, json }: { title: ReactNode; code: string; json?: boolean }) {
  return (
    <Panel title={title}>
      <pre tabIndex={0}><code>{json ? paint(code) : code}</code></pre>
    </Panel>
  );
}

/** One request in three languages. The reader's choice applies to every sample on the page. */
export function RequestSample({ request, title }: { request: Request; title: ReactNode }) {
  const written = samples(request);
  return (
    <Panel
      title={title}
      tools={
        <span className="d-code-langs" role="group" aria-label="Language">
          {LANGUAGES.map((l) => (
            <button type="button" key={l.id} data-lang-pick={l.id} aria-pressed={l.id === "curl"}>{l.label}</button>
          ))}
        </span>
      }
    >
      {LANGUAGES.map((l) => (
        <pre key={l.id} data-lang={l.id} tabIndex={0}><code>{written[l.id]}</code></pre>
      ))}
    </Panel>
  );
}
