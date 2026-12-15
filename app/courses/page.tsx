import type { Metadata } from "next";
import CourseList from "../../components/CourseList";
import { SITE } from "../../lib/site";

export const metadata: Metadata = {
  title: "Courses | Shree Shyam Tally Institute, Bhankrota",
  description: "Tally, GST, Excel, RS-CIT, typing and web courses in Bhankrota, Jaipur.",
};

export default function CoursesPage() {
  return (
    <main>
      <section className="pagehead">
        <h1>Our Courses</h1>
        <p>Choose your course. Classroom training in Hindi and English, in 3 and 6 month courses.</p>
      </section>
      <section className="sec">
        <CourseList />
      </section>
      <section className="cta-band">
        <h2>Not sure which course to choose?</h2>
        <a className="btn" href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
      </section>
    </main>
  );
}
