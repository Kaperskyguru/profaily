import "@/app/styles/enterprise.css";
import { PageShell } from "@/components/layout/PageShell";
import { Cells } from "@/components/sections/enterprise/Cells";
import { ConnectDemo } from "@/components/sections/enterprise/ConnectDemo";
import { PlanCards } from "@/components/sections/enterprise/PlanCards";
import { Receipt } from "@/components/sections/enterprise/Receipt";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { Faq } from "@/components/sections/shared/Faq";
import { PageHero } from "@/components/sections/shared/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { OgUrl } from "@/components/ui/OgUrl";
import { faqJsonLd } from "@/content/comparisons";
import { enterpriseFaq, enterpriseHero, enterpriseMail, enterpriseMeta, enterpriseSignup, enterpriseSteps } from "@/content/enterprise";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(enterpriseMeta);

export default function Page() {
  return (
    <PageShell>
      <OgUrl path={enterpriseMeta.path} />
      <JsonLd data={faqJsonLd(enterpriseFaq)} />
      <main id="main" className="pg-ent">
        <PageHero
          solo
          crumbs={[{ href: "/pricing", label: "Pricing" }, { label: "Enterprise" }]}
          pill={enterpriseHero.pill}
          title={enterpriseHero.title}
          lede={enterpriseHero.lede}
          primary={{ href: enterpriseSignup, label: "Create your platform" }}
          secondary={{ href: "/developers", label: "Read the API docs" }}
          note="Free Sandbox, with a key at once. No card."
          visual={<ConnectDemo />}
        />

        <section className="wrap section tight" aria-labelledby="ent-how-h">
          <div className="sec-head center rv">
            <h2 id="ent-how-h">From sign-up to a distributed video</h2>
            <p className="lead">Your user stays in your product. Profaily does the connecting and distribution behind it.</p>
          </div>
          <ol className="steps ent-steps">
            {enterpriseSteps.map((s) => (
              <li key={s.heading} className="rv">
                <h3>{s.heading}</h3>
                <p>{s.body}</p>
                {s.media.kind === "image" ? (
                  <figure className={`ent-shot${s.media.frame ? " framed" : ""}`}>
                    <img src={s.media.src} alt={s.media.alt} width={s.media.width} height={s.media.height} loading="lazy" />
                  </figure>
                ) : (
                  <figure className="ent-api">
                    <pre><code>{s.media.text}</code></pre>
                  </figure>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section tight has-grid" aria-labelledby="ent-plans-h">
          <div className="sec-head center rv">
            <h2 id="ent-plans-h">Plans</h2>
            <p className="lead">A monthly platform fee covers the first accounts. Each account after that is priced by band. Prices are in naira for visitors in Nigeria and in US dollars everywhere else.</p>
          </div>
          <PlanCards />
          <p className="fine ent-fine">
            Every plan has the full API, webhooks, the hosted connect page and unlimited posting within fair use. Launch and Scale pay the one-time setup, which covers the first month&rsquo;s platform fee.
          </p>
        </section>

        <section className="wrap section tight" aria-labelledby="ent-count-h">
          <Receipt />
        </section>

        <section className="wrap section tight" aria-labelledby="ent-feat-h">
          <div className="sec-head center rv">
            <h2 id="ent-feat-h">What you get</h2>
          </div>
          <Cells />
        </section>

        <Faq
          id="enterprise-faq"
          heading="Questions from teams adding distribution"
          lede={<>Something else? <a href={enterpriseMail}>Email us</a> or see <a href="/contact">contact</a>.</>}
          items={enterpriseFaq}
        />

        <CtaBand
          heading="Give your users video distribution"
          lede="Create your platform in a few minutes and get a Sandbox key at once. Pick a paid plan when you are ready, or talk to us about a contract."
          primary={{ href: enterpriseSignup, label: "Create your platform" }}
          secondary={{ href: enterpriseMail, label: "Talk to us" }}
        />
      </main>
    </PageShell>
  );
}
