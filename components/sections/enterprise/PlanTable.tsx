"use client";
import { enterpriseMail, enterprisePlans } from "@/content/enterprise";
import { useCurrency } from "@/lib/region";

/** The plans in the visitor's currency (lib/region.ts): naira in Nigeria, dollars everywhere else. Blank until the API answers, so the page never flashes the wrong one. */
export function PlanTable() {
  const currency = useCurrency();
  const show = <T,>(pick: (c: NonNullable<typeof currency>) => T, empty: T) => (currency ? pick(currency) : empty);
  const cell = (featured?: boolean) => (featured ? "rec" : undefined);
  return (
    <div className="table-wrap rv">
      <table className="ent-table" aria-busy={currency === null}>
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
            <th scope="row">Platform fee, a month</th>
            {enterprisePlans.map((p) => <td key={p.name} className={cell(p.featured)}>{show((c) => p.fee[c], " ")}</td>)}
          </tr>
          <tr>
            <th scope="row">Accounts included</th>
            {enterprisePlans.map((p) => <td key={p.name} className={cell(p.featured)}>{p.included}</td>)}
          </tr>
          <tr>
            <th scope="row">Accounts after that</th>
            {enterprisePlans.map((p) => (
              <td key={p.name} className={cell(p.featured)}>
                {show((c) => p.extra[c], [] as string[]).map((line) => <span className="ent-line" key={line}>{line}</span>)}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Setup</th>
            {enterprisePlans.map((p) => <td key={p.name} className={cell(p.featured)}>{show((c) => p.setup[c], " ")}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
