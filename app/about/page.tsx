import PageSchema from "@/components/PageSchema";
import { seo } from "../../lib/data";
import Link from "next/link";

export const generateMetadata = () => seo("/about", "About Us | Shree Shyam Tally Institute, Bhankrota", "About Shree Shyam Tally Institute, a classroom computer institute in Bhankrota, Jaipur.");

const css = `
.a-hero{display:grid;grid-template-columns:1.2fr 1fr;gap:56px;align-items:center;padding:96px max(20px,calc((100% - var(--w))/2)) 150px;color:#fff;background:radial-gradient(#29d9ff33 1.3px,transparent 1.5px) 0 0/24px 24px,linear-gradient(120deg,#071a52,#10235e 60%,#1d3f9e)}
.a-hero h1 em{font-style:normal;color:#29d9ff}
.a-hero p{margin-top:18px;max-width:52ch;color:#d6def5}
.a-book{background:#fbf8f1;color:#1b2233;border-radius:8px;padding:28px;box-shadow:12px 12px 0 #29d9ff;animation:a-up .9s ease both}
.a-book b{display:block;font-family:Sora,sans-serif;border-bottom:2px solid #10235e;padding-bottom:10px}
.a-book div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #e6dfcc;animation:a-up .6s ease both}
.a-book strong{color:#1d3f9e;text-align:right}
.a-stats{position:relative;display:grid;grid-template-columns:repeat(4,1fr);max-width:var(--w);margin:-64px auto 0;background:#fff;border-radius:12px;box-shadow:0 20px 50px #071a5226}
.a-stats div{padding:28px 20px;text-align:center;border-left:1px solid #eee8d9}
.a-stats b{display:block;font:800 28px Sora,sans-serif;color:#10235e}
.a-steps{display:grid;grid-template-columns:repeat(4,1fr);margin-top:44px;border-top:2px solid #d9d3c3}
.a-step{position:relative;padding:32px 20px 0 0}
.a-step::before{content:"";position:absolute;top:-10px;left:0;width:18px;height:18px;border-radius:50%;background:#fff;border:4px solid #f28a1f;transition:transform .3s}
.a-step:hover::before{transform:scale(1.4)}
.a-step h3,.a-area h3{color:#10235e;margin-bottom:8px}
.a-areas{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:32px}
.a-area{display:block;text-decoration:none;background:#fff;border-radius:10px;padding:32px;border-bottom:4px solid #10235e;transition:transform .3s,border-color .3s,box-shadow .3s}
.a-area:hover{transform:translateY(-6px);border-color:#f28a1f;box-shadow:0 16px 32px #071a521f}
.a-area span{display:block;margin-top:18px;font-weight:600;color:#f28a1f}
@keyframes a-up{from{opacity:0;translate:0 28px}to{opacity:1;translate:0 0}}
@supports (animation-timeline:view()){.a-step,.a-area{animation:a-up both;animation-timeline:view();animation-range:entry 0% entry 60%}}
@media(max-width:860px){.a-hero,.a-areas,.a-steps{grid-template-columns:1fr}.a-stats{grid-template-columns:1fr 1fr;margin:-64px 16px 0}.a-steps{border:0;gap:28px}.a-step{border-top:2px solid #d9d3c3}}
@media(prefers-reduced-motion:reduce){.a-book,.a-book div,.a-step,.a-area{animation:none}.a-area,.a-step::before{transition:none}}
`;

const book = [["Location", "Bhankrota, Jaipur"], ["Training", "Offline classroom"], ["Method", "Practical, on computer"], ["Language", "Hindi and English"], ["Duration", "3 or 6 months"]];
const stats = [["3 & 6", "Month courses"], ["3", "Course areas"], ["2", "Teaching languages"], ["Small", "Batch size"]];
const steps = [
  ["Understand", "Each topic is explained in clear, simple language."],
  ["Practise", "You try it yourself on a computer."],
  ["Repeat", "Practice continues until the concept clicks."],
  ["Apply", "Use the skill in a shop, an office or freelance work."],
];
const areas = [
  ["Tally & Accounting", "Tally Prime, GST and Advanced Excel for real accounting work.", "tally"],
  ["Computer Basics", "RS-CIT, basic computer and typing for a strong start.", "computer"],
  ["IT & Web Skills", "Web design, development and digital marketing.", "it"],
];

export default function AboutPage() {
  return (
    <main>
      <PageSchema path="/about" />
      <style>{css}</style>
      <section className="a-hero">
        <div>
          <h1>Skills you can <em>use at work</em></h1>
          <p>Shree Shyam Tally Institute is a classroom computer institute in Bhankrota, Jaipur, teaching accounting, computer and web skills.</p>
        </div>
        <aside className="a-book">
          <b>Institute at a glance</b>
          {book.map(([k, v], i) => <div key={k} style={{ animationDelay: `${0.3 + i * 0.12}s` }}><span>{k}</span><strong>{v}</strong></div>)}
        </aside>
      </section>

      <section className="a-stats">
        {stats.map(([n, t]) => <div key={t}><b>{n}</b>{t}</div>)}
      </section>

      <section className="sec">
        <h2>How You Learn</h2>
        <p className="sub">A simple method, followed in every course.</p>
        <div className="a-steps">
          {steps.map(([t, d]) => <div className="a-step" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>

      <section className="sec alt">
        <h2>What We Teach</h2>
        <div className="a-areas">
          {areas.map(([t, d, id]) => (
            <Link className="a-area" href={`/courses#${id}`} key={id}><h3>{t}</h3><p>{d}</p><span>View courses →</span></Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2>Visit us and see the classroom</h2>
        <Link className="btn" href="/courses">View All Courses</Link>
      </section>
    </main>
  );
}
