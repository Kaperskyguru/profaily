"use client";
import { enterpriseCounting, enterpriseExample as ex } from "@/content/enterprise";
import { useCurrency } from "@/lib/region";

const money = (n: number, c: "ngn" | "usd") => (c === "ngn" ? `₦${n.toLocaleString("en-NG")}` : `$${n.toLocaleString("en-US")}`);

/** The counting rules and a month's slip that adds up to a total, in the visitor's currency. The customers are examples; the arithmetic is the price list. */
export function Receipt() {
  const c = useCurrency();
  const extra = ex.accounts - ex.included;
  return (
    <div className="ent-count">
      <div className="ent-count-text">
        <h2 id="ent-count-h">How accounts are counted</h2>
        <p className="ent-count-lead">You are billed for the brands your customers use, not for sign-ups.</p>
        <ul className="ent-rules">
          {enterpriseCounting.map((r) => (
            <li key={r.heading}>
              <h3>{r.heading}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="ent-slip">
        <p className="ent-slip-title">An example month on Launch</p>
        <div className="ent-units" aria-hidden>
          {Array.from({ length: ex.accounts }, (_, i) => <i key={i} className={i < ex.included ? "in" : "extra"} />)}
        </div>
        <p className="ent-units-key">
          <span><i className="in" aria-hidden />{ex.included} in the platform fee</span>
          <span><i className="extra" aria-hidden />{extra} at {c ? money(ex.unit[c], c) : "\u00a0"} each</span>
        </p>
        <table>
          <caption className="sr-only">Accounts billed in an example month</caption>
          <thead><tr><th scope="col">Customer</th><th scope="col" className="n">Accounts</th></tr></thead>
          <tbody>
            {ex.rows.map((r) => (
              <tr key={r.who}>
                <th scope="row"><b>{r.who}</b><small>{r.note}</small></th>
                <td className="n">{r.accounts}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">Billable accounts</th><td className="n">{ex.accounts}</td></tr>
            <tr><th scope="row">Platform fee, includes {ex.included} accounts</th><td className="n">{c ? money(ex.fee[c], c) : ""}</td></tr>
            <tr><th scope="row">Accounts {ex.included + 1} to {ex.accounts}: {extra} × {c ? money(ex.unit[c], c) : ""}</th><td className="n">{c ? money(extra * ex.unit[c], c) : ""}</td></tr>
          </tfoot>
        </table>
        <p className="ent-slip-total">
          <span>Total, excluding VAT</span>
          <strong>{c ? money(ex.fee[c] + extra * ex.unit[c], c) : "\u00a0"}</strong>
        </p>
      </div>
    </div>
  );
}
