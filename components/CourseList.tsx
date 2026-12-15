"use client";
import { useEffect, useState } from "react";
import { CATEGORIES, type Course } from "../lib/courses";
import { SITE } from "../lib/site";

const css = `
.cl-bar{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.cl-tab{padding:10px 18px;border-radius:30px;border:2px solid #10235e;background:#fff;color:#10235e;font:600 15px Hind,sans-serif;cursor:pointer}
.cl-tab.on{background:#10235e;color:#fff}
.cl-search{flex:1;min-width:200px;padding:10px 18px;border-radius:30px;border:2px solid #d9d3c3;font:inherit}
.cl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:22px}
.cl-in{animation:cl-in .6s ease both}
.cl-card{position:relative;overflow:hidden;height:100%;display:flex;flex-direction:column;gap:12px;padding:30px 26px;border-radius:8px;border:1px solid #d9d3c3;background:#fff;transition:transform .3s,box-shadow .3s}
.cl-card::before{content:"";position:absolute;top:0;left:0;height:3px;width:40px;background:#29d9ff;transition:width .45s ease}
.cl-card:hover{transform:translateY(-4px);box-shadow:0 14px 30px #071a521f}
.cl-card:hover::before{width:100%}
.cl-img{margin:-30px -26px 6px;aspect-ratio:16/9;background-size:cover;background-position:center;transition:transform .5s}
.cl-card:hover .cl-img{transform:scale(1.06)}
.cl-card::before{z-index:1}
.cl-tag{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#1d3f9e}
.cl-card h3{color:#10235e;font-size:20px}
.cl-card a{margin-top:auto;align-self:flex-start}
@keyframes cl-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.cl-in{animation:none}.cl-card,.cl-card::before{transition:none}}
`;

// Photo ka naam: "Tally Prime (Basic)" -> tally-prime-basic.jpg
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CourseList({ courses }: { courses: Course[] }) {
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");

  // A link like /courses#tally opens that category
  useEffect(() => {
    const id = location.hash.slice(1);
    if (CATEGORIES.some(c => c.id === id)) setCat(id);
  }, []);

  const list = courses.filter(
    c => (cat === "all" || c.cat === cat) && c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <style>{css}</style>
      <div className="cl-bar">
        {[{ id: "all", name: "All" }, ...CATEGORIES].map(c => (
          <button key={c.id} className={"cl-tab" + (cat === c.id ? " on" : "")} onClick={() => setCat(c.id)}>{c.name}</button>
        ))}
        <input className="cl-search" placeholder="Search courses" aria-label="Search courses" value={query} onChange={e => setQuery(e.target.value)} />
      </div>

      {list.length === 0 && <p>No courses found.</p>}
      <div className="cl-grid">
        {list.map((c, i) => (
          <div className="cl-in" key={cat + c.name} style={{ animationDelay: `${i * 40}ms` }}>
            <article className="cl-card">
              <div className="cl-img" role="img" aria-label={c.name}
                style={{ backgroundImage: [(c as { image?: string }).image, `${slug(c.name)}.jpg`, `${slug(c.name)}.svg`]
                  .filter((f): f is string => !!f).map(f => `url("${f.startsWith("http") ? f : "/courses/" + f}")`).join(", ") }} />
              <span className="cl-tag">{CATEGORIES.find(x => x.id === c.cat)?.name}</span>
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              <p className="dur">3 months / 6 months</p>
              <a className="btn small" target="_blank" rel="noopener noreferrer"
                href={`https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(`Hello, I want to know about the ${c.name} course.`)}`}>
                Enquire Now
              </a>
            </article>
          </div>
        ))}
      </div>
    </>
  );
}
