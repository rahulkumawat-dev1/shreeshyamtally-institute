import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Shree Shyam Tally Institute, Bhankrota",
  description: "About Shree Shyam Tally Institute, a classroom computer institute in Bhankrota, Jaipur.",
};

const css = `
.ab-hero{padding:110px max(20px,calc((100% - var(--w))/2));background:radial-gradient(circle at 85% 20%,#29d9ff26,transparent 45%),#071a52;color:#fff}
.ab-hero small{color:#29d9ff;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
.ab-hero h1{max-width:18ch;margin-top:14px}
.ab-hero p{margin-top:18px;max-width:58ch;color:#d6def5}
.ab-up{animation:ab-up .8s ease both}
.ab-two{display:grid;grid-template-columns:1fr 1.3fr;gap:56px}
.ab-list{list-style:none;padding:0;counter-reset:n}
.ab-row{counter-increment:n;display:grid;grid-template-columns:70px 1fr;padding:26px 0;border-top:1px solid #d9d3c3;position:relative}
.ab-row::before{content:"0" counter(n);font:700 18px Sora,sans-serif;color:#1d3f9e}
.ab-row::after{content:"";position:absolute;top:-1px;left:0;height:2px;width:0;background:#29d9ff;transition:width .5s ease}
.ab-row:hover::after{width:100%}
.ab-row h3{grid-column:2;color:#071a52}
.ab-row p{grid-column:2;color:#4b5570}
.ab-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1px;background:#d9d3c3;border:1px solid #d9d3c3;margin-top:32px}
.ab-cell{background:#fff;padding:32px 26px;transition:background .3s,color .3s}
.ab-cell h3{color:#071a52;margin-bottom:10px;transition:color .3s}
.ab-cell:hover{background:#071a52;color:#d6def5}
.ab-cell:hover h3{color:#29d9ff}
@keyframes ab-up{from{opacity:0;translate:0 24px}to{opacity:1;translate:0 0}}
@supports (animation-timeline:view()){.ab-row,.ab-cell{animation:ab-up both;animation-timeline:view();animation-range:entry 0% entry 60%}}
@media(max-width:860px){.ab-two{grid-template-columns:1fr;gap:16px}}
@media(prefers-reduced-motion:reduce){.ab-up,.ab-row,.ab-cell{animation:none}.ab-row::after,.ab-cell{transition:none}}
`;

const values = [
  ["Practical first", "Every topic is practised on a computer, not just read from notes."],
  ["Clear language", "Classes are taught in Hindi and English so everyone can follow."],
  ["Small batches", "Smaller groups mean more personal attention."],
  ["Close to home", "Classes right in Bhankrota, so you save travel time."],
];
const who = [
  ["Students", "Add a useful skill alongside school or college."],
  ["Job seekers", "Prepare for office and accounts roles."],
  ["Shop owners", "Manage your own books, GST and stock."],
  ["Freelancers", "Learn web and marketing skills to take on clients."],
];

export default function AboutPage() {
  return (
    <main>
      <style>{css}</style>
      <section className="ab-hero">
        <small className="ab-up">About Us</small>
        <h1 className="ab-up">Practical computer education in Bhankrota</h1>
        <p className="ab-up">Classroom training in Tally, accounting, computer basics and web skills.</p>
      </section>
      <section className="sec ab-two">
        <h2>Who We Are</h2>
        <p>Shree Shyam Tally Institute offers hands-on classroom training in Hindi and English. We explain clearly, practise on real computers and repeat until it clicks. Courses run for 3 or 6 months.</p>
      </section>
      <section className="sec alt ab-two">
        <h2>Why Learn With Us</h2>
        <ul className="ab-list">
          {values.map(([title, text]) => <li className="ab-row" key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </section>
      <section className="sec">
        <h2>Who Can Join</h2>
        <div className="ab-grid">
          {who.map(([title, text]) => <div className="ab-cell" key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>
      <section className="cta-band">
        <h2>Ready to start learning?</h2>
        <Link className="btn" href="/courses">View All Courses</Link>
      </section>
    </main>
  );
}
