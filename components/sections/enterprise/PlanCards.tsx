"use client";
import { enterprisePlans } from "@/content/enterprise";
import { Icon } from "@/components/ui/Glyph";
import { useCurrency } from "@/lib/region";

/** The four plans side by side in the site's own plan cards. Naira in Nigeria, dollars elsewhere (lib/region.ts); blank until the API answers. */
export function PlanCards() {
  const currency = useCurrency();
  return (
    <ul className="plans ent-plans">
      {enterprisePlans.map((p) => {
        const paid = p.fee.usd !== "Free" && p.fee.usd !== "Custom";
        return (
          <li className={`plan${p.featured ? " pop" : ""}`} key={p.name}>
            <div>
              <h3>{p.name}</h3>
              <p className="aud">{p.audience}</p>
            </div>
            <div>
              <p className={`price${currency ? "" : " wait"}`} aria-live="polite" aria-busy={!currency}>
                {currency ? p.fee[currency] : "\u00a0"}
                {paid && currency ? <small>/ month</small> : null}
              </p>
              <p className="bill">{paid ? "Excluding VAT" : "\u00a0"}</p>
            </div>
            <ul className="hl">
              <li><Icon name="check" />{p.included}</li>
              {(currency ? p.extra[currency] : []).map((line) => <li key={line}><Icon name="check" />{line}</li>)}
              <li className="muted">Setup: {currency ? p.setup[currency] : "\u00a0"}</li>
            </ul>
            <a className={`btn btn-block ${p.featured ? "btn-primary" : "btn-ghost"}`} href={p.href}>{p.cta}</a>
          </li>
        );
      })}
    </ul>
  );
}
