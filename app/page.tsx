import PageSchema from "@/components/PageSchema";
import Link from "next/link";
import HomeEffects from "../components/HomeEffects";
import HeroTitle from "../components/HeroTitle";

const L = ({ children }: { children: string }) => <span className="magnetic-label">{children}</span>;

const groups = [
  ["Tally & Accounting", "Real accounting skills for any shop, office or CA firm.", ["Tally Prime (Basic)", "Tally with GST", "Advanced Tally", "Advanced Excel"], "/tally-courses"],
  ["Computer Basics", "Start from zero and learn to use a computer with confidence.", ["RS-CIT", "Basic Computer", "Hindi Typing", "English Typing"], "/computer-courses"],
  ["IT & Web Skills", "Modern skills for jobs, freelancing or your own business.", ["Digital Marketing", "Web Designing", "Web Development", "HTML, CSS & JavaScript"], "/it-courses"],
] as const;

const who = [
  ["Students", "Add a skill alongside school or college and get ahead in exams and interviews."],
  ["Job seekers", "Learn Tally, Excel or typing to qualify for office and accounts roles."],
  ["Shop owners", "Keep your own books, GST and stock without depending on others."],
  ["Freelancers", "Learn web design, development or digital marketing and take on clients."],
];
const why = [
  ["Practical first", "Every topic is done on a computer, not just from notes."],
  ["Clear language", "Taught in Hindi and English so nobody is left behind."],
  ["Job-ready skills", "Skills you can use right away in a shop, an office or as a freelancer."],
  ["Close to home", "Classes right in Bhankrota, so you save travel time."],
];
const learn = ["Creating a company and ledgers", "Sales, purchase, payment and receipt vouchers", "Inventory and stock management", "GST entries and reports", "Bank reconciliation", "TDS and payroll basics", "Balance sheet and profit and loss", "Data backup and security"];
const steps = [
  ["Send an enquiry", "Fill in the form or call/WhatsApp us."],
  ["Visit the institute", "See the classroom and get details on courses, batch timings and fees."],
  ["Join a batch", "Pick the batch that suits you and start classes."],
];
const faq = [
  ["What are the course durations?", "Our courses run for 3 months or 6 months, depending on the course and your goal."],
  ["What are the fees?", "Fees are shared when you visit the institute. Call or WhatsApp us to plan a visit."],
  ["Do I need computer knowledge before joining?", "No. Courses like Basic Computer and RS-CIT start from the basics."],
];
const courses = ["Tally Prime", "Tally with GST", "Advanced Tally", "Advanced Excel", "RS-CIT", "Basic Computer", "Hindi / English Typing", "Digital Marketing", "Web Designing", "Web Development", "HTML, CSS & JS"];

const schema = {
  "@context": "https://schema.org", "@type": "EducationalOrganization", name: "Shree Shyam Tally Institute",
  address: { "@type": "PostalAddress", addressLocality: "Bhankrota", addressRegion: "Rajasthan", addressCountry: "IN" },
};

const Cards = ({ items }: { items: string[][] }) =>
  items.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>);

export default function Home() {
  return (
    <main id="top">
      <PageSchema path="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="hero big">
        <canvas id="hero-dots" aria-hidden="true" />
        <div className="hero-text">
          <p className="tag">Classroom computer institute in Bhankrota, Jaipur</p>
            <HeroTitle />
          <p className="lead">From Tally Prime and GST to Excel, typing and web development. Hands-on classroom training, taught in Hindi and English, in 3 and 6 month courses.</p>
          <div className="cta">
            <Link className="btn lg" href="/contact#enquiry"><L>Book a Free Demo Class</L></Link>
            <Link className="btn lg ghost" href="/courses"><L>View All Courses</L></Link>
          </div>
          <ul className="ticks"><li>Offline classroom</li><li>Practical training</li><li>Small batches</li></ul>
        </div>
        <div className="voucher" aria-label="Tally voucher example">
          <div className="v-head"><b>Payment Voucher</b><span>No. 101</span></div>
          <div className="v-row"><span>Dr  Rent A/c</span><span className="amt" data-n="15000">0</span></div>
          <div className="v-row"><span>Dr  GST Input A/c</span><span className="amt" data-n="2700">0</span></div>
          <div className="v-row cr"><span>Cr  Cash A/c</span><span className="amt" data-n="17700">0</span></div>
          <div className="v-foot" id="bal">Matching the entry...</div>
        </div>
      </section>

      <section className="band">
        <div><b>3 &amp; 6</b><span>month courses</span></div>
        <div><b>11+</b><span>courses to choose from</span></div>
        <div><b>Hindi + English</b><span>taught in both languages</span></div>
        <div><b>Small</b><span>batches, personal attention</span></div>
      </section>

      <section id="courses" className="sec">
        <h2>Our Courses</h2>
        <p className="sub">Pick a category to see what is taught. For fees, visit the institute or call/WhatsApp us.</p>
        <div className="groups">
          {groups.map(([title, text, list, href]) => (
            <article className="grp" key={title}>
              <h3>{title}</h3><p>{text}</p>
              <ul>{list.map(c => <li key={c}>{c}</li>)}</ul>
              <p className="dur">3 months / 6 months</p>
              <Link className="more" href={href}>View details</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sec alt">
        <h2>Who Can Join</h2>
        <p className="sub">Our courses are built for people at different stages of life.</p>
        <div className="why four"><Cards items={who} /></div>
      </section>

      <section className="sec split">
        <div>
          <h2>Why Learn With Us</h2>
          <p className="sub">We keep it simple: explain clearly, practise on real computers, repeat until it clicks.</p>
          <Link className="btn" href="/about"><L>About the institute</L></Link>
        </div>
        <div className="why two"><Cards items={why} /></div>
      </section>

      <section className="sec dark">
        <div className="cols">
          <div>
            <h2>What You Will Learn in Tally</h2>
            <p className="sub">Our most popular course, taught step by step with practice entries.</p>
            <Link className="btn" href="/tally-courses"><L>See Tally courses</L></Link>
          </div>
          <ul className="check light">{learn.map(i => <li key={i}>{i}</li>)}</ul>
        </div>
      </section>

      <section id="admission" className="sec">
        <h2>How to Get Admission</h2>
        <p className="sub">Three simple steps. No long forms.</p>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      </section>

      <section className="sec alt">
        <h2>Common Questions</h2>
        <div className="faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <Link className="more" href="/faq">See all questions</Link>
      </section>

      <section className="sec" id="enquiry">
        <h2>Enquiry Form</h2>
        <p className="sub">Submit the form and your message opens in WhatsApp.</p>
        <form id="form" className="form">
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Mobile number<input name="phone" type="tel" required pattern="[0-9]{10}" maxLength={10} autoComplete="tel" /></label>
          <label>Course<select name="course">{courses.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Duration<select name="dur"><option>3 months</option><option>6 months</option></select></label>
          <button className="btn lg" type="submit"><L>Send on WhatsApp</L></button>
        </form>
      </section>
      <HomeEffects />
    </main>
  );
}