import PageSchema from "@/components/PageSchema";
import { seo } from "../../lib/data";
import ContactForm from "../../components/ContactForm";
import { SITE } from "../../lib/site";

export const generateMetadata = () => seo("/contact", "Contact Us | Shree Shyam Tally Institute, Bhankrota", "Contact Shree Shyam Tally Institute in Bhankrota, Jaipur for course enquiries.");

const css = `
.c-hero{padding:80px max(20px,calc((100% - var(--w))/2)) 130px;color:#fff;background:radial-gradient(#29d9ff33 1.3px,transparent 1.5px) 0 0/24px 24px,linear-gradient(120deg,#071a52,#1d3f9e)}
.c-hero p{margin-top:12px;color:#d6def5}
.c-wrap{position:relative;display:grid;grid-template-columns:1fr 1.5fr;gap:28px;align-items:start;max-width:var(--w);margin:-70px auto 80px;padding:0 16px}
.c-cards{display:grid;gap:16px}
.c-card{display:block;text-decoration:none;background:#fff;border-radius:14px;padding:26px;border-left:5px solid #29d9ff;box-shadow:0 14px 34px #071a5221;transition:transform .3s,border-color .3s;animation:c-up .7s ease both}
a.c-card:hover{transform:translateX(8px);border-color:#f28a1f}
.c-card b{display:block;font-family:Sora,sans-serif;color:#071a52}
.c-form{display:grid;grid-template-columns:1fr 1fr;gap:18px;background:#fff;border-radius:16px;padding:36px;box-shadow:0 20px 50px #071a5226;animation:c-up .8s ease both}
.c-form h2{grid-column:1/-1;font-size:28px;margin:0}
.c-form label{display:grid;gap:6px;font-weight:600}
.c-form input,.c-form select,.c-form textarea{width:100%;padding:13px;font:inherit;border:1.5px solid #d9d3c3;border-radius:8px;background:#fbf8f1;transition:border-color .2s,box-shadow .2s}
.c-form :is(input,select,textarea):focus{outline:0;border-color:#29d9ff;box-shadow:0 0 0 4px #29d9ff33}
.c-form .full{grid-column:1/-1}
@keyframes c-up{from{opacity:0;translate:0 30px}}
@media(max-width:860px){.c-wrap{grid-template-columns:1fr}.c-form{grid-template-columns:1fr;padding:24px}}
@media(prefers-reduced-motion:reduce){.c-card,.c-form{animation:none;transition:none}}
`;

export default function ContactPage() {
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${SITE.name}, ${SITE.address}`);
  return (
    <main>
      <PageSchema path="/contact" />
      <style>{css}</style>
      <section className="c-hero">
        <h1>Contact Us</h1>
        <p>Ask about courses, batches and fees, or plan a visit.</p>
      </section>
      <div className="c-wrap" id="enquiry">
        <div className="c-cards">
          <a className="c-card" href={`tel:+${SITE.waNumber}`}><b>Call us</b>Tap to call the institute</a>
          <a className="c-card" href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b>Send us a message</a>
          <a className="c-card" href={map} target="_blank" rel="noopener noreferrer"><b>Visit us</b>{SITE.address} · Open in Google Maps</a>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}
