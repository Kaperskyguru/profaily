import "@/app/styles/slack.css";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { Faq } from "@/components/sections/shared/Faq";
import { PageHero } from "@/components/sections/shared/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { OgUrl } from "@/components/ui/OgUrl";
import { SLACK_LIVE } from "@/content/channels";
import { faqJsonLd } from "@/content/comparisons";
import { slackPage as c } from "@/content/slack";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(c.meta);

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Profaily for Slack",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://useprofaily.com/slack",
  description: c.meta.description,
  publisher: { "@type": "Organization", name: "Profaily", url: "https://useprofaily.com" },
};

/** Dark until launch day: the page does not exist (404) unless NEXT_PUBLIC_SLACK_LIVE=1 was set at build time. */
export default function Page() {
  if (!SLACK_LIVE) notFound();
  return (
    <PageShell>
      <OgUrl path={c.meta.path} />
      <JsonLd data={faqJsonLd(c.faq.map((f) => ({ q: f.q, a: f.a })))} />
      <JsonLd data={softwareJsonLd} />
      <main className="pg-slack">
        <PageHero
          crumbs={[{ href: "/", label: "Home" }, { label: "Slack" }]}
          pill={c.hero.pill}
          title={c.hero.title}
          lede={c.hero.lede}
          secondary={{ href: "#setup", label: "See how to set it up" }}
          note="On the Business and Agency plans."
        />

        <section className="wrap section" aria-labelledby="slk-does">
          <div className="sec-head">
            <h2 id="slk-does">What your team does in Slack</h2>
          </div>
          <ul className="slk-cards">
            {c.does.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" aria-labelledby="slk-commands">
          <div className="sec-head">
            <h2 id="slk-commands">Commands for the rest</h2>
            <p className="lead">Type <code>/profaily</code> in any channel where Profaily is. Only you see the answer.</p>
          </div>
          <dl className="slk-commands">
            {c.commands.map((r) => (
              <div key={r.cmd}>
                <dt><code>{r.cmd}</code></dt>
                <dd>{r.what}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap section slk-agencies" aria-labelledby="slk-agencies-h">
          <div className="sec-head">
            <h2 id="slk-agencies-h">{c.agencies.title}</h2>
            <p className="lead">{c.agencies.lede}</p>
          </div>
          <ul className="slk-cards">
            {c.agencies.points.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" aria-labelledby="slk-ask">
          <div className="sec-head">
            <h2 id="slk-ask">{c.assistant.title}</h2>
            <p className="lead">{c.assistant.lede}</p>
          </div>
          <ul className="slk-asks">
            {c.assistant.asks.map((a) => <li key={a}>&ldquo;{a}&rdquo;</li>)}
          </ul>
          <p className="slk-note">{c.assistant.note}</p>
        </section>

        <section className="wrap section" aria-labelledby="slk-safe">
          <div className="sec-head">
            <h2 id="slk-safe">Built so nothing goes out by surprise</h2>
          </div>
          <ul className="slk-cards">
            {c.safety.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" id="setup" aria-labelledby="slk-setup">
          <div className="sec-head">
            <h2 id="slk-setup">Set it up in minutes</h2>
            <p className="lead">Step by step, with what each screen says, in <a href="/help/connect-slack">the help article</a>.</p>
          </div>
          <ol className="slk-steps">
            {c.setup.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <Faq heading="Questions about Profaily for Slack" items={c.faq.map((f) => ({ q: f.q, a: f.a }))} id="slack-faq" />
        <CtaBand />
      </main>
    </PageShell>
  );
}
