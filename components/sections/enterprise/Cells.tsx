import { enterpriseFeatures, type FeatureId } from "@/content/enterprise";

/** A cropped piece of the interface per capability, built in HTML at its true size, docked to the cell's edge. */
const FRAGMENTS: Record<FeatureId, React.ReactNode> = {
  brands: (
    <div className="ent-fr" data-ui>
      <p className="ent-fr-t">Northwind Coffee</p>
      <ul className="ent-fr-list">
        <li><b>Northwind Roasters</b><small>TikTok, YouTube</small></li>
        <li className="sel"><b>Northwind Events</b><small>Instagram, Facebook</small></li>
        <li><b>Northwind Wholesale</b><small>No channels yet</small></li>
      </ul>
    </div>
  ),
  usage: (
    <div className="ent-fr" data-ui>
      <table className="ent-fr-table">
        <thead><tr><th scope="col">Customer</th><th scope="col" className="n">Brands</th><th scope="col" className="n">Billable</th></tr></thead>
        <tbody>
          <tr><th scope="row">user_8231</th><td className="n">3</td><td className="n">3</td></tr>
          <tr><th scope="row">user_8302</th><td className="n">2</td><td className="n">0</td></tr>
          <tr><th scope="row">user_8340</th><td className="n">1</td><td className="n">1</td></tr>
        </tbody>
      </table>
    </div>
  ),
  webhooks: (
    <div className="ent-fr" data-ui>
      <p className="ent-fr-t">channel.needs_reconnect</p>
      <dl className="ent-fr-dl">
        <div><dt>Customer</dt><dd>user_8231</dd></div>
        <div><dt>Brand</dt><dd>Northwind Coffee</dd></div>
        <div><dt>Channel</dt><dd>TikTok, @northwindcoffee</dd></div>
        <div><dt>Signature</dt><dd>Signed with your secret</dd></div>
      </dl>
    </div>
  ),
  sandbox: (
    <div className="ent-fr" data-ui>
      <p className="ent-fr-t">Sandbox</p>
      <dl className="ent-fr-dl">
        <div><dt>Accounts</dt><dd>2 of 2</dd></div>
        <div><dt>Post status</dt><dd>published</dd></div>
        <div><dt>simulated</dt><dd>true</dd></div>
      </dl>
    </div>
  ),
  limits: (
    <div className="ent-fr" data-ui>
      <label className="ent-fr-field"><span>Brands per customer</span><output>5</output></label>
      <p className="ent-fr-err"><b>402 LIMIT_REACHED</b> This customer already has 5 brands.</p>
    </div>
  ),
  suspend: (
    <div className="ent-fr" data-ui>
      <p className="ent-fr-t">Northwind Coffee</p>
      <p className="ent-fr-switch"><span className="knob" aria-hidden /><b>Suspended</b></p>
      <p className="ent-fr-note">Reads still work. Changes return 402.</p>
    </div>
  ),
};

export function Cells() {
  return (
    <div className="ent-cells-grid">
      {enterpriseFeatures.map((f, i) => (
        <article className="ent-cell rv" style={{ ["--d" as string]: `${(i % 3) * 0.08}s` }} key={f.id}>
          <div className="ent-cell-text">
            <h3>{f.heading}</h3>
            <p>{f.body}</p>
          </div>
          <div className="ent-cell-fr">{FRAGMENTS[f.id]}</div>
        </article>
      ))}
    </div>
  );
}
