"use client";
import { useState } from "react";
import { ConnectFragment } from "./ConnectFragment";

/** The page's one live thing: the visitor types their company's name and the page their users will see carries it. Blank, it reads "Your company". */
export function ConnectDemo() {
  const [name, setName] = useState("");
  return (
    <div className="ent-demo">
      <div className="ent-demo-text">
        <h2>The page your users see</h2>
        <p>Each user connects their channels on a Profaily page that carries your name and logo. Type your company name to see it.</p>
        <label className="ent-try" htmlFor="ent-company">
          <span>Your company</span>
          <input id="ent-company" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Type its name" maxLength={40} autoComplete="organization" />
        </label>
      </div>
      <ConnectFragment name={name} />
    </div>
  );
}
