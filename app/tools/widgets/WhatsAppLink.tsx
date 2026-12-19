"use client";

import { useMemo, useState } from "react";
import { CopyButton, charCount, useToolUse } from "./shared";

const CODES: { code: string; name: string }[] = [
  { code: "91", name: "India (+91)" },
  { code: "971", name: "UAE (+971)" },
  { code: "1", name: "USA and Canada (+1)" },
  { code: "44", name: "UK (+44)" },
  { code: "65", name: "Singapore (+65)" },
  { code: "61", name: "Australia (+61)" },
  { code: "977", name: "Nepal (+977)" },
  { code: "880", name: "Bangladesh (+880)" },
  { code: "94", name: "Sri Lanka (+94)" },
];

function check(code: string, raw: string): { digits: string; error: string; notes: string[] } {
  const notes: string[] = [];
  let d = raw.replace(/\D/g, "");
  if (!d) return { digits: "", error: "Type the WhatsApp number to build the link.", notes };
  if (/[^\d\s()+-]/.test(raw)) notes.push("Removed letters and symbols from the number.");
  const intl = /^\s*(\+|00)/.test(raw);
  if (/^\s*00/.test(raw)) d = d.slice(2);
  if ((intl || (code === "91" && d.length === 12)) && d.startsWith(code)) {
    d = d.slice(code.length);
    notes.push(`Removed the country code from the number box, since +${code} is already picked.`);
  } else if (intl) {
    return { digits: d, error: `This number starts with a different country code from +${code}. Pick the matching country, then type the number without its code.`, notes };
  }
  if (d.startsWith("0")) {
    d = d.replace(/^0+/, "");
    notes.push("Removed the leading 0. WhatsApp links use the number without it.");
  }
  if (code === "91") {
    if (d.length !== 10) return { digits: d, error: `Indian mobile numbers have 10 digits. This one has ${d.length}.`, notes };
    if (!/^[6-9]/.test(d)) return { digits: d, error: "Indian mobile numbers start with 6, 7, 8 or 9. Check the first digit.", notes };
  } else if (d.length < 6 || d.length > 14) {
    return { digits: d, error: "That number looks too short or too long. Check it against the country's format.", notes };
  }
  return { digits: d, error: "", notes };
}

export default function WhatsAppLink() {
  const touch = useToolUse("whatsapp-link-generator");
  const [code, setCode] = useState("91");
  const [phone, setPhone] = useState("98765 43210");
  const [msg, setMsg] = useState("Hi! I saw your post about the weekend Canva workshop. Are seats still open?");

  const res = useMemo(() => check(code, phone), [code, phone]);
  const text = msg.trim();
  const link = res.error ? "" : `https://wa.me/${code}${res.digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  const pretty = res.digits ? `+${code} ${res.digits}` : "";

  return (
    <div className="tl-tool card">
      <div className="tl-fields c2">
        <label>
          Country code
          <select value={code} onChange={(e) => { touch(); setCode(e.target.value); }}>
            {CODES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        </label>
        <label>
          <span>WhatsApp number <small>without the country code</small></span>
          <input type="tel" inputMode="tel" autoComplete="off" value={phone} placeholder="98765 43210" onChange={(e) => { touch(); setPhone(e.target.value); }} />
        </label>
      </div>
      <label>
        <span>Prefilled message <small>optional, {charCount(msg)} characters</small></span>
        <textarea value={msg} style={{ minHeight: 100 }} onChange={(e) => { touch(); setMsg(e.target.value); }} />
      </label>

      <div className="tl-out" aria-live="polite">
        <h3>Your click to chat link</h3>
        {res.error ? (
          <p className="note err" style={{ margin: 0 }}>{res.error}</p>
        ) : (
          <>
            <div className="tl-result">{link}</div>
            <div className="row">
              <CopyButton text={link} label="Copy link" />
              <a className="btn soft sm" href={link} target="_blank" rel="noopener noreferrer">Test the link<span className="tl-sr"> (opens WhatsApp in a new tab)</span></a>
            </div>
            <div className="tl-wa" aria-label="Preview of the message the visitor will send">
              {text ? <p>{text}</p> : <p style={{ opacity: 0.6 }}>The chat opens with an empty message box.</p>}
              <small>Sent to {pretty}</small>
            </div>
          </>
        )}
        {res.notes.length > 0 && (
          <ul className="tl-warn">
            {res.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          The link uses WhatsApp&apos;s wa.me format: country code and number as digits only, then your message encoded so spaces and emoji survive. The visitor can still edit the message before sending.
        </p>
      </div>
    </div>
  );
}
