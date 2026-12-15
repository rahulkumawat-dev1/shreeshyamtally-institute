"use client";
import { useState } from "react";
import { SITE } from "../lib/site";

export const groups: [string, [string, string][]][] = [
  ["Courses", [
    ["Which courses do you offer?", "Courses are offered in Tally and accounting, computer basics, and IT and web skills. See the Courses page for the full list."],
    ["What are the course durations?", "Our courses run for 3 months or 6 months, depending on the course and your goal."],
    ["Do I need computer knowledge before joining?", "No. Courses like Basic Computer and RS-CIT start from the basics."],
  ]],
  ["Classes", [
    ["Are the classes online or offline?", "Classes are held offline, in the classroom in Bhankrota, Jaipur."],
    ["In which language are classes taught?", "Classes are taught in Hindi and English."],
    ["Is the training practical?", "Yes. Topics are practised on a computer, not just read from notes."],
  ]],
  ["Admission & Fees", [
    ["How do I get admission?", "Send an enquiry, visit the institute, then join the batch that suits you."],
    ["What are the fees?", "Fees are shared when you visit the institute. Call or WhatsApp us to plan a visit."],
    ["Can I attend a demo class first?", "Yes, you can ask for a free demo class through WhatsApp."],
  ]],
];

const css = `
.fq-hero{text-align:center;color:#fff;padding:88px 20px 110px;background:radial-gradient(circle at 15% 20%,#29d9ff40,transparent 35%),radial-gradient(circle at 85% 80%,#f28a1f40,transparent 35%),#071a52}
.fq-hero p{color:#d6def5;margin-top:10px}
.fq-search{display:block;width:min(620px,100%);margin:30px auto 0;padding:18px 28px;border-radius:50px;border:3px solid #29d9ff;font:inherit;box-shadow:0 14px 40px #0006}
.fq-tabs{position:relative;display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin:-32px 16px 0}
.fq-tab{padding:18px 26px;border:0;border-radius:12px;background:#fff;color:#071a52;font:700 16px Sora,sans-serif;box-shadow:0 12px 28px #071a5226;cursor:pointer}
.fq-tab.on{background:#f28a1f;color:#1b1200}
.fq-body{display:grid;grid-template-columns:1fr 320px;gap:40px;align-items:start;padding:64px max(20px,calc((100% - var(--w))/2)) 88px;background:#fbf8f1}
.fq-item{background:#fff;border-radius:14px;margin-bottom:14px;box-shadow:0 4px 14px #071a520f;border-left:5px solid #d9d3c3;animation:fq-in .5s ease both;transition:border-color .3s,box-shadow .3s}
.fq-item:hover{box-shadow:0 12px 28px #071a521f}
.fq-item[open]{border-color:#f28a1f}
.fq-item summary{display:flex;align-items:center;gap:16px;cursor:pointer;list-style:none;padding:22px}
.fq-item summary::-webkit-details-marker{display:none}
.fq-num{flex:none;width:42px;height:42px;display:grid;place-items:center;border-radius:10px;background:#eef2ff;color:#1d3f9e;font-weight:700}
.fq-item[open] .fq-num{background:#071a52;color:#29d9ff}
.fq-q{flex:1;font:600 17px Sora,sans-serif;color:#071a52}
.fq-item summary::after{content:"+";font-size:26px;color:#f28a1f;transition:transform .3s}
.fq-item[open] summary::after{transform:rotate(45deg)}
.fq-item p{padding:0 22px 22px 80px;color:#4b5570}
.fq-help{position:sticky;top:96px;background:#071a52;color:#d6def5;border-radius:16px;padding:30px;box-shadow:10px 10px 0 #29d9ff}
.fq-help h3{color:#fff;margin-bottom:10px}
.fq-help .btn{display:block;text-align:center;margin-top:20px}
@keyframes fq-in{from{opacity:0;translate:0 20px}}
@media(max-width:860px){.fq-body{grid-template-columns:1fr}.fq-help{position:static}.fq-item p{padding-left:22px}}
@media(prefers-reduced-motion:reduce){.fq-item{animation:none}}
`;

export default function FaqList() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const list = groups
    .filter(([title]) => tab === "All" || tab === title)
    .flatMap(([, items]) => items)
    .filter(([q, a]) => (q + a).toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <style>{css}</style>
      <section className="fq-hero">
        <h1>How can we help you?</h1>
        <p>Search your question or pick a topic.</p>
        <input className="fq-search" placeholder="Search, for example: fees" aria-label="Search questions" value={query} onChange={e => setQuery(e.target.value)} />
      </section>
      <div className="fq-tabs">
        {["All", ...groups.map(g => g[0])].map(t => (
          <button key={t} className={"fq-tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <section className="fq-body">
        <div>
          {list.length === 0 && <p>No matching question. Ask us on WhatsApp.</p>}
          {list.map(([q, a], i) => (
            <details className="fq-item" name="faq" key={q} style={{ animationDelay: `${i * 50}ms` }}>
              <summary><span className="fq-num">{i + 1}</span><span className="fq-q">{q}</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <aside className="fq-help">
          <h3>Still have a question?</h3>
          <p>Message us about courses, batch timings or fees.</p>
          <a className="btn" href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </aside>
      </section>
    </>
  );
}
