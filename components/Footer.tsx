import Link from "next/link";
import { SITE } from "../lib/site";

const courses = [["Tally & Accounting", "/tally-courses"], ["Computer Basics", "/computer-courses"], ["IT & Web Skills", "/it-courses"]];
const quick = [["About", "/about"], ["All Courses", "/courses"], ["FAQ", "/faq"], ["Contact", "/contact"]];

const List = ({ items }: { items: string[][] }) => (
  <ul>{items.map(([name, href]) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul>
);

export default function Footer() {
  const wa = `https://wa.me/${SITE.waNumber}`;
  return (
    <>
      <footer className="site-foot">
        <div className="fgrid">
          <div>
            <h3>{SITE.name}</h3>
            <p>Classroom computer institute. Practical training in Hindi and English, in 3 and 6 month courses.</p>
          </div>
          <div><h4>Courses</h4><List items={courses} /></div>
          <div><h4>Quick Links</h4><List items={quick} /></div>
          <div>
            <h4>Visit Us</h4>
            <p>{SITE.address}</p>
            <p><a href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
          </div>
        </div>
        <div className="fbar">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <a href="#">Back to top</a>
        </div>
      </footer>
      <a className="wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </>
  );
}
