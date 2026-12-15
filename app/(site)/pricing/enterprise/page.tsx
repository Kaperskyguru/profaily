import "@/app/styles/pricing.css";
import { PageShell } from "@/components/layout/PageShell";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { Faq } from "@/components/sections/shared/Faq";
import { PageHero } from "@/components/sections/shared/PageHero";
import { Icon } from "@/components/ui/Glyph";
import { JsonLd } from "@/components/ui/JsonLd";
import { OgUrl } from "@/components/ui/OgUrl";
import { faqJsonLd } from "@/content/comparisons";
import {
  enterpriseCounting, enterpriseFaq, enterpriseFeatures, enterpriseHero, enterpriseMail, enterpriseMeta, enterprisePlans, enterpriseSteps,
} from "@/content/enterprise";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(enterpriseMeta);

export default function Page() {
  return (
    <PageShell>
      <OgUrl path={enterpriseMeta.path} />
      <JsonLd data={faqJsonLd(enterpriseFaq)} />
      <main id="main" className="pg-pricing">
        <PageHero
          solo
          crumbs={[{ href: "/pricing", label: "Pricing" }, { label: "Enterprise" }]}
          pill={enterpriseHero.pill}
          title={enterpriseHero.title}
          lede={enterpriseHero.lede}
          primary={{ href: enterpriseMail, label: "Talk to us" }}
          secondary={{ href: "/developers", label: "Read the API docs" }}
        />

        <section className="wrap section tight" aria-labelledby="ent-how-h">
          <div className="sec-head center rv">
            <h2 id="ent-how-h">From sign-up to a published video</h2>
            <p className="lead">Your user stays in your product. Profaily does the connecting and publishing behind it.</p>
          </div>
          <ol className="steps four">
            {enterpriseSteps.map((s) => (
              <li key={s.heading}>
                <h3>{s.heading}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section tight compare" aria-labelledby="ent-plans-h">
          <div className="sec-head center rv">
            <h2 id="ent-plans-h">Plans</h2>
            <p className="lead">A monthly platform fee covers the first accounts. Each account after that is priced by band. Prices are per month, in naira for companies billed in Nigeria and in US dollars for everyone else, and exclude VAT.</p>
          </div>
          <div className="table-wrap rv">
            <table className="ent-table">
              <caption className="sr-only">Profaily Enterprise plans compared</caption>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Plan</span></th>
                  {enterprisePlans.map((p) => (
                    <th scope="col" className={`plan-col${p.featured ? " rec" : ""}`} key={p.name}>
                      {p.name}
                      <a className={`btn ${p.featured ? "btn-primary" : "btn-ghost"}`} href={enterpriseMail}>{p.cta}</a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Platform fee in naira</th>
                  {enterprisePlans.map((p) => <td key={p.name} className={p.featured ? "rec" : undefined}>{p.fee.ngn}</td>)}
                </tr>
                <tr>
                  <th scope="row">Platform fee in dollars</th>
                  {enterprisePlans.map((p) => <td key={p.name} className={p.featured ? "rec" : undefined}>{p.fee.usd}</td>)}
                </tr>
                <tr>
                  <th scope="row">Accounts included</th>
                  {enterprisePlans.map((p) => <td key={p.name} className={p.featured ? "rec" : undefined}>{p.included}</td>)}
                </tr>
                <tr>
                  <th scope="row">Accounts after that</th>
                  {enterprisePlans.map((p) => (
                    <td key={p.name} className={p.featured ? "rec" : undefined}>
                      {p.extra.map((line) => <span className="ent-line" key={line}>{line}</span>)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Setup</th>
                  {enterprisePlans.map((p) => <td key={p.name} className={p.featured ? "rec" : undefined}>{p.setup}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="fine">
            Every plan has the full API, webhooks, the hosted connect page and unlimited posting within fair use. Launch and Scale pay the one-time setup, which covers the first month&rsquo;s platform fee.
          </p>
        </section>

        <section className="wrap section tight" aria-labelledby="ent-count-h">
          <div className="sec-head center rv">
            <h2 id="ent-count-h">How accounts are counted</h2>
          </div>
          <div className="grid-4">
            {enterpriseCounting.map((c, i) => (
              <article className="tile-card rv" style={{ ["--d" as string]: `${i * 0.08}s` }} key={c.heading}>
                <h3>{c.heading}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section tight" aria-labelledby="ent-feat-h">
          <div className="sec-head center rv">
            <h2 id="ent-feat-h">What you get</h2>
          </div>
          <div className="grid-3">
            {enterpriseFeatures.map((f, i) => (
              <article className="tile-card rv" style={{ ["--d" as string]: `${i * 0.08}s` }} key={f.heading}>
                <span className="tile-ic"><Icon name={f.icon} /></span>
                <h3>{f.heading}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        <Faq
          id="enterprise-faq"
          heading="Questions from teams adding publishing"
          lede={<>Something else? <a href={enterpriseMail}>Email us</a> or see <a href="/contact">contact</a>.</>}
          items={enterpriseFaq}
        />

        <CtaBand
          heading="Offer video publishing to your users"
          lede="Tell us who your users are and how many you expect. We will set you up with a Sandbox key and a plan."
          primary={{ href: enterpriseMail, label: "Talk to us" }}
          secondary={{ href: "/developers", label: "Read the API docs" }}
        />
      </main>
    </PageShell>
  );
}
