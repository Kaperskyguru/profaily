import "@/app/styles/developers.css";
import type { ReactNode } from "react";
import { Code, RequestSample } from "@/components/docs/Code";
import { DocsBehavior } from "@/components/docs/DocsBehavior";
import { Fields } from "@/components/docs/Fields";
import { OgUrl } from "@/components/ui/OgUrl";
import { platformEventPayload, platformEvents, platformFlow, platformGroups } from "@/content/api/platform";
import { groups, type Endpoint } from "@/content/api/reference";
import { developersPage as c } from "@/content/developers";
import { API_ROOTS } from "@/content/gone";
import { API_BASE, OPENAPI_URL, describeOperation, exampleResponse, platformExample } from "@/lib/api-docs";
import { links } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(c.meta);

// Google requests the paths printed below as pages of this site (content/gone.js).
for (const { endpoints } of [...groups, ...platformGroups]) {
  for (const { key } of endpoints) {
    const root = key.split("/")[1];
    if (!API_ROOTS.includes(root)) throw new Error(`Add "${root}" to API_ROOTS in content/gone.js: ${key} would be a 404 in Search Console.`);
  }
}

const anchor = (key: string) => key.replace(/[{}]/g, "").replace(/[^a-z0-9]+/g, "-");

const guides = [
  { id: "introduction", title: "Introduction" },
  { id: "quickstart", title: "Quickstart" },
  { id: "authentication", title: "Authentication" },
  { id: "errors", title: "Errors" },
  { id: "limits", title: "Rate limits" },
  { id: "idempotency", title: "Safe retries" },
  { id: "webhooks", title: "Webhooks" },
  { id: "platform", title: "Platform API" },
];

function Method({ name }: { name: string }) {
  return <span className={`d-method m-${name}`}>{name === "delete" ? "DEL" : name.toUpperCase()}</span>;
}

/** One row of the page: what to read on the left, what to paste on the right. */
function Row({ id, children, code }: { id: string; children: ReactNode; code?: ReactNode }) {
  return (
    <section className="d-row" id={id} aria-labelledby={`${id}-h`}>
      <div className="d-prose">{children}</div>
      <div className="d-rail">{code && <div className="d-rail-stick">{code}</div>}</div>
    </section>
  );
}

function EndpointRow({ endpoint, platform = false }: { endpoint: Endpoint; platform?: boolean }) {
  const [method, path] = endpoint.key.split(" ");
  const op = describeOperation(method, path, platform);
  const id = anchor(endpoint.key);
  return (
    <Row
      id={id}
      code={
        <>
          <RequestSample request={endpoint.request} title={endpoint.title} />
          <Code title={<>Response <span className="d-status">{op.status}</span></>} code={platform ? platformExample(endpoint.key) : exampleResponse(endpoint.key)} json />
        </>
      }
    >
      <h3 id={`${id}-h`}><a href={`#${id}`}>{endpoint.title}</a></h3>
      <p className="d-route">
        <Method name={method} />
        <code>{path}</code>
        <span className="d-needs">{op.permission} permission</span>
      </p>
      <p>{endpoint.about}</p>
      {op.path.length > 0 && (<><h4>Path</h4><Fields fields={op.path} /></>)}
      {op.query.length > 0 && (<><h4>Query</h4><Fields fields={op.query} /></>)}
      {op.body.length > 0 && (<><h4>Body</h4><Fields fields={op.body} /></>)}
      {op.returns.length > 0 && (<><h4>Returns</h4><Fields fields={op.returns} showRequired={false} /></>)}
    </Row>
  );
}

/** The product's own sequence, each step linked to the call that does it. */
const path = [
  { title: "Upload", call: "POST /media/uploads", body: "Send the file, then complete the upload.", href: `#${anchor("post /media/uploads")}` },
  { title: "Draft", call: "POST /posts", body: "Choose channels and write the caption.", href: `#${anchor("post /posts")}` },
  { title: "Schedule", call: "POST /posts/{id}/schedule", body: "Pick a time, or publish now.", href: `#${anchor("post /posts/{id}/schedule")}` },
  { title: "Published", call: "post.published", body: "A signed webhook says it went out.", href: "#webhooks" },
];

export default function Page() {
  return (
    <>
      <OgUrl path={c.meta.path} />
      <div className="docs" data-lang-chosen="curl">
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="docs-top">
          <button type="button" className="docs-menu" data-docs-menu aria-expanded="false" aria-controls="docs-nav">Menu</button>
          <a href="/" aria-label="Profaily home" className="docs-logo">
            <img src="/assets/profaily-lockup-trim.svg" alt="" width="112" height="24" />
          </a>
          <span className="docs-name">API reference</span>
          <label className="docs-search">
            <span className="sr-only">Search the reference</span>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <input type="search" placeholder="Search endpoints" data-docs-search autoComplete="off" />
            <kbd aria-hidden="true">/</kbd>
          </label>
          <nav aria-label="Links">
            <a href={OPENAPI_URL}>OpenAPI file</a>
            <a href="/mcp">MCP server</a>
            <a className="docs-cta" href={links.register}>Get an API key</a>
          </nav>
        </header>

        <nav className="docs-side" id="docs-nav" aria-label="API reference">
          <label className="docs-side-search">
            <span className="sr-only">Search the reference</span>
            <input type="search" placeholder="Search endpoints" data-docs-search autoComplete="off" />
          </label>
          <p className="docs-empty" data-docs-empty hidden>Nothing matches. Try a path such as /posts.</p>
          <div data-group>
            <p className="d-side-title">Guides</p>
            <ul>
              {guides.map((g) => <li key={g.id} data-find={g.title.toLowerCase()}><a href={`#${g.id}`}>{g.title}</a></li>)}
            </ul>
          </div>
          {groups.map((g) => (
            <div key={g.id} data-group>
              <p className="d-side-title"><a href={`#${g.id}`}>{g.title}</a></p>
              <ul>
                {g.endpoints.map((e) => {
                  const [method, path] = e.key.split(" ");
                  return (
                    <li key={e.key} data-find={`${g.title} ${e.title} ${e.key}`.toLowerCase()}>
                      {/* The path stays out of the link's text: a bare site-relative path as anchor text
                          gets picked up as a URL to crawl, and these endpoints live on the API host, not
                          here, so every one of them became a 404 in Search Console. */}
                      <a href={`#${anchor(e.key)}`}><span>{e.title}</span><Method name={method} /></a>
                      <code className="sr-only">{path}</code>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {platformGroups.map((g) => (
            <div key={g.id} data-group>
              <p className="d-side-title"><a href={`#${g.id}`}>Platform: {g.title}</a></p>
              <ul>
                {g.endpoints.map((e) => {
                  const [method, path] = e.key.split(" ");
                  return (
                    <li key={e.key} data-find={`platform ${g.title} ${e.title} ${e.key}`.toLowerCase()}>
                      <a href={`#${anchor(e.key)}`}><span>{e.title}</span><Method name={method} /></a>
                      <code className="sr-only">{path}</code>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <main className="docs-main" id="main" tabIndex={-1}>
          <Row id="introduction" code={<Code title="Base URL" code={API_BASE} />}>
            <h1 id="introduction-h">Profaily API</h1>
            <p className="d-lead">Upload, schedule and publish your brands&rsquo; videos to YouTube, TikTok, Instagram and Facebook from your own software.</p>
          </Row>

          <section className="d-path" aria-labelledby="path-h">
            <h2 id="path-h">A video&rsquo;s path through the API</h2>
            <ol>
              {path.map((s) => (
                <li key={s.title}>
                  <a href={s.href}>
                    <b>{s.title}</b>
                    <code>{s.call}</code>
                    <span>{s.body}</span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <Row id="quickstart" code={<>{c.quickstart.map((s, i) => <Code key={s.title} title={`${i + 1}. ${s.title}`} code={s.code} />)}</>}>
            <h2 id="quickstart-h">Quickstart</h2>
            <p>From a file on your computer to a scheduled video.</p>
            <ol className="d-steps">
              {c.quickstart.map((s) => (
                <li key={s.title}><b>{s.title}</b><span>{s.body}</span></li>
              ))}
            </ol>
          </Row>

          <Row id="authentication" code={<Code title="Every request" code={`Authorization: Bearer pk_live_your_key`} />}>
            <h2 id="authentication-h">Authentication</h2>
            {c.authentication.body.map((p) => <p key={p}>{p}</p>)}
            <h4>Permissions</h4>
            <dl className="d-pairs">
              {c.authentication.permissions.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.body}</dd></div>)}
            </dl>
          </Row>

          <Row id="errors" code={<Code title="Error" code={c.errorShape} json />}>
            <h2 id="errors-h">Errors</h2>
            <p>Every error has the same shape. Branch on <code>code</code>; <code>message</code> is for people and may change.</p>
            <div className="d-table-scroll">
              <table>
                <thead><tr><th className="num">Status</th><th>Code</th><th>When</th></tr></thead>
                <tbody>{c.errors.map((e) => <tr key={e.code}><td className="num">{e.status}</td><td><code>{e.code}</code></td><td>{e.when}</td></tr>)}</tbody>
              </table>
            </div>
          </Row>

          <Row id="limits" code={<Code title="Response headers" code={c.limitHeaders} />}>
            <h2 id="limits-h">Rate limits</h2>
            <p>Each key may make 120 requests a minute, and a team 30 changes a minute. Over that, the answer is 429 with <code>Retry-After</code>.</p>
            <p>Each paying account also has a monthly allowance, separate from the one for AI apps, which resets on the 1st.</p>
            <div className="d-table-scroll">
              <table>
                <thead><tr><th>Plan</th><th className="num">Requests a month</th></tr></thead>
                <tbody>{c.limits.map((l) => <tr key={l.plan}><td>{l.plan}</td><td className="num">{l.requests}</td></tr>)}</tbody>
              </table>
            </div>
          </Row>

          <Row id="idempotency" code={<Code title="Publish, safe to repeat" code={c.idempotency} />}>
            <h2 id="idempotency-h">Safe retries</h2>
            <p>Send an <code>Idempotency-Key</code> header on any change, and always on publish. Repeat the same request with the same key within 24 hours and you get the first answer; nothing happens twice.</p>
            <p>Every video also has a <code>version</code>. Send it back to refuse a change made on an outdated copy, or leave it out to act on the video as it is now.</p>
          </Row>

          <Row
            id="webhooks"
            code={
              <>
                <Code title="post.published" code={c.webhookPayload} json />
                <Code title="Check the signature (Node.js)" code={c.webhookVerify} />
              </>
            }
          >
            <h2 id="webhooks-h">Webhooks</h2>
            <p>Add an https address in Settings, then API. Profaily calls it for every video of the team, including those made in the app.</p>
            <dl className="d-pairs">
              {c.webhookEvents.map((e) => <div key={e.name}><dt><code>{e.name}</code></dt><dd>{e.when}</dd></div>)}
            </dl>
            <h4>Receiving</h4>
            <p>Answer with any 2xx within 10 seconds. A failed delivery is retried for about 18 hours, and an address that keeps failing for three days is switched off. A delivery can repeat: use the <code>Profaily-Delivery</code> header, a UUID that is the same on every retry of one delivery, to ignore one you have handled.</p>
            <h4>Verifying</h4>
            <p><code>Profaily-Signature</code> is <code>t=&lt;unix seconds&gt;,v1=&lt;HMAC-SHA256 of &quot;t.body&quot;&gt;</code>, keyed with the signing secret shown when you added the address. Refuse anything older than five minutes.</p>
          </Row>

          {groups.map((g) => (
            <div key={g.id}>
              <Row id={g.id}>
                <h2 id={`${g.id}-h`}>{g.title}</h2>
                <p>{g.about}</p>
              </Row>
              {g.endpoints.map((e) => <EndpointRow key={e.key} endpoint={e} />)}
            </div>
          ))}

          <Row id="platform" code={<><Code title="From sign-up to publishing" code={platformFlow} /><Code title="channel.needs_reconnect" code={platformEventPayload} json /></>}>
            <h2 id="platform-h">Platform API</h2>
            <p>For companies that offer publishing inside their own product. A partner key, which Profaily creates for you, manages <em>customers</em>: your users, each with their own brands and channels. Customers never sign in to Profaily.</p>
            <ol className="d-steps">
              <li><b>Create a customer</b><span>One call when your user signs up. The same external_id returns the same customer.</span></li>
              <li><b>Give them a brand</b><span>Add the Profaily-Customer header to act for one customer.</span></li>
              <li><b>Send them to a connect link</b><span>They connect each channel on a page that carries your name and logo, then return to your site.</span></li>
              <li><b>Publish for them</b><span>Every call in this reference accepts the header, and reaches only that customer&rsquo;s brands.</span></li>
            </ol>
            <p>Partner calls count against your key&rsquo;s rate limits like any other. The Platform file is <a href="/developers/openapi-platform.json">separate</a> from the public one, because only partner keys have these routes.</p>
            <h4>Webhooks</h4>
            <p>Your customers&rsquo; video and channel events arrive at your own endpoints, with <code>customer</code> and <code>brand_id</code> added to each payload.</p>
            <dl className="d-pairs">
              {[...c.webhookEvents, ...platformEvents].map((e) => <div key={e.name}><dt><code>{e.name}</code></dt><dd>{e.when}</dd></div>)}
            </dl>
          </Row>

          {platformGroups.map((g) => (
            <div key={g.id}>
              <Row id={g.id}>
                <h2 id={`${g.id}-h`}>{g.title}</h2>
                <p>{g.about}</p>
              </Row>
              {g.endpoints.map((e) => <EndpointRow key={e.key} endpoint={e} platform />)}
            </div>
          ))}

          <footer className="docs-foot">
            <p>Profaily API v1</p>
            <a href="/">useprofaily.com</a>
            <a href="/contact">Contact support</a>
            <a href={links.status}>Status</a>
          </footer>
        </main>
        <DocsBehavior />
      </div>
    </>
  );
}
