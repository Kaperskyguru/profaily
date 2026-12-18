"use client";
import { useState } from "react";

type Row = { id: string; name: string; handle: string };

const ROWS: Row[] = [
  { id: "tiktok", name: "TikTok", handle: "@northwindcoffee" },
  { id: "instagram", name: "Instagram", handle: "@northwind.coffee" },
  { id: "youtube", name: "YouTube", handle: "Northwind Coffee" },
  { id: "facebook", name: "Facebook", handle: "Northwind Coffee" },
];

/**
 * The hosted connect page as the partner's user sees it: the partner's name and logo, one row per channel, a
 * progress line, a Done button back to the partner. It is a cropped fragment of the real page (frontend
 * /connect), at its true size, and it works: a Connect button marks that row connected.
 */
export function ConnectFragment({ name, connected: start = ["tiktok"], interactive = true }: { name: string; connected?: string[]; interactive?: boolean }) {
  const [done, setDone] = useState<string[]>(start);
  const shown = name.trim() || "Your company";
  const mark = shown.trim().charAt(0).toUpperCase();
  const toggle = (id: string) => interactive && setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  return (
    <div className="ent-conn" data-ui>
      <div className="ent-conn-head">
        <span className="ent-conn-logo" aria-hidden>{mark}</span>
        <div>
          <p className="ent-conn-name">{shown}</p>
          <p className="ent-conn-sub">Connect your accounts</p>
        </div>
      </div>
      <p className="ent-conn-prog">{done.length} of {ROWS.length} connected</p>
      <div className="ent-conn-bar" aria-hidden><i style={{ width: `${(done.length / ROWS.length) * 100}%` }} /></div>
      <ul className="ent-conn-rows">
        {ROWS.map((r) => {
          const on = done.includes(r.id);
          return (
            <li key={r.id} className={on ? "on" : undefined}>
              <span className="ent-conn-ch">
                <b>{r.name}</b>
                <small>{on ? `Connected as ${r.handle}` : "Not connected"}</small>
              </span>
              {interactive ? (
                <button type="button" onClick={() => toggle(r.id)} aria-pressed={on} aria-label={`${on ? "Disconnect" : "Connect"} ${r.name}`}>
                  {on ? "Connected" : "Connect"}
                </button>
              ) : (
                <span className="ent-conn-state">{on ? "Connected" : "Connect"}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="ent-conn-foot">Powered by Profaily. Profaily never sees your password.</p>
      <span className="ent-conn-done">Done, back to {shown}</span>
    </div>
  );
}
