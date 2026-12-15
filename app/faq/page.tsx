import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "../../lib/site";

export const metadata: Metadata = {
  title: "FAQ | Shree Shyam Tally Institute, Bhankrota",
  description: "Common questions about courses, admission, fees and classes.",
};

const css = `
.f-hero{padding:80px max(20px,calc((100% - var(--w))/2));color:#fff;background:radial-gradient(#29d9ff33 1.3px,transparent 1.5px) 0 0/24px 24px,linear-gradient(120deg,#071a52,#1d3f9e)}
.f-hero p{margin-top:12px;color:#d6def5}
.f-wrap{display:grid;grid-template-columns:1fr 2fr;gap:56px;padding:64px max(20px,calc((100% - var(--w))/2));border-bottom:1px solid #d9d3c3}
.f-wrap h2{position:sticky;top:96px;align-self:start;font-size:28px}
.f-item{background:#fff;border:1px solid #d9d3c3;border-radius:8px;margin-bottom:12px;transition:border-color .3s,box-shadow .3s}
.f-item[open]{border-color:#29d9ff;box-shadow:0 10px 24px #071a521a}
.f-item summary{display:flex;justify-content:space-between;gap:16px;cursor:pointer;list-style:none;padding:20px 22px;font:600 17px Sora,sans-serif;color:#071a52}
.f-item summary::-webkit-details-marker{display:none}
.f-item summary::after{content:"+";font-size:24px;line-height:1;color:#f28a1f;transition:transform .3s}
.f-item[open] summary::after{transform:rotate(45deg)}
.f-item p{padding:0 22px 20px;color:#4b5570;animation:f-in .4s ease}
@keyframes f-in{from{opacity:0;translate:0 -8px}}
@media(max-width:860px){.f-wrap{grid-template-columns:1fr;gap:20px;padding-top:40px;padding-bottom:40px}.f-wrap h2{position:static}}
@media(prefers-reduced-motion:reduce){.f-item p{animation:none}.f-item,.f-item summary::after{transition:none}}
`;

const groups: [string, [string, string][]][] = [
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

export default function FaqPage() {
  return (
    <main>
      <style>{css}</style>
      <section className="f-hero">
        <h1>Frequently Asked Questions</h1>
        <p>Answers about courses, classes and admission.</p>
      </section>
      {groups.map(([title, items]) => (
        <section className="f-wrap" key={title}>
          <h2>{title}</h2>
          <div>
            {items.map(([q, a]) => (
              <details className="f-item" name={title} key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      ))}
      <section className="cta-band">
        <h2>Still have a question?</h2>
        <a className="btn" href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        <Link href="/courses">Browse courses →</Link>
      </section>
    </main>
  );
}
