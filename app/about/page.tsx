import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Shree Shyam Tally Institute, Bhankrota",
  description: "About Shree Shyam Tally Institute, a classroom computer institute in Bhankrota, Jaipur.",
};

const css = `
.ab-up{animation:ab-up .8s ease both}
.ab-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:22px;margin-top:28px}
.ab-card{background:#fff;border:1px solid #d9d3c3;border-radius:16px;padding:28px;animation:ab-up .8s ease both;transition:transform .3s,box-shadow .3s,border-color .3s}
.ab-card:hover{transform:translateY(-10px) rotate(-1deg);box-shadow:0 18px 36px #10235e26;border-color:#29d9ff}
.ab-card span{display:inline-block;font-size:44px;animation:ab-float 3s ease-in-out infinite}
.ab-card h3{color:#10235e;margin:10px 0 6px}
@keyframes ab-up{from{opacity:0;translate:0 40px}to{opacity:1;translate:0 0}}
@keyframes ab-float{50%{transform:translateY(-8px)}}
@supports (animation-timeline:view()){.ab-card{animation-timeline:view();animation-range:entry 0% entry 60%}}
@media(prefers-reduced-motion:reduce){.ab-up,.ab-card,.ab-card span{animation:none}.ab-card{transition:none}}
`;

const values = [
  ["🖥️", "Practical first", "Every topic is practised on a computer, not just read from notes."],
  ["🗣️", "Clear language", "Classes are taught in Hindi and English so everyone can follow."],
  ["👥", "Small batches", "Smaller groups mean more personal attention."],
  ["📍", "Close to home", "Classes right in Bhankrota, so you save travel time."],
];
const who = [
  ["🎒", "Students", "Add a useful skill alongside school or college."],
  ["💼", "Job seekers", "Prepare for office and accounts roles."],
  ["🏪", "Shop owners", "Manage your own books, GST and stock."],
  ["🚀", "Freelancers", "Learn web and marketing skills to take on clients."],
];

const Cards = ({ items }: { items: string[][] }) => (
  <div className="ab-grid">
    {items.map(([icon, title, text]) => (
      <div className="ab-card" key={title}>
        <span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p>
      </div>
    ))}
  </div>
);

export default function AboutPage() {
  return (
    <main>
      <style>{css}</style>
      <section className="pagehead">
        <h1 className="ab-up">About Us</h1>
        <p className="ab-up">A classroom computer institute in Bhankrota, Jaipur.</p>
      </section>
      <section className="sec">
        <h2>Who We Are</h2>
        <p className="sub">Shree Shyam Tally Institute teaches Tally, accounting, computer basics and web skills through hands-on classroom training. We explain clearly, practise on real computers and repeat until it clicks. Courses run for 3 or 6 months.</p>
      </section>
      <section className="sec alt">
        <h2>Why Learn With Us</h2>
        <Cards items={values} />
      </section>
      <section className="sec">
        <h2>Who Can Join</h2>
        <Cards items={who} />
      </section>
      <section className="cta-band">
        <h2>Ready to start learning?</h2>
        <Link className="btn" href="/courses">View All Courses</Link>
      </section>
    </main>
  );
}
