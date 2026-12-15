"use client";
import { useEffect, useState, type PointerEvent } from "react";
import { CATEGORIES, COURSES } from "../lib/courses";
import { SITE } from "../lib/site";

const css = `
.cl-bar{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}
.cl-tab{padding:10px 18px;border-radius:30px;border:2px solid #10235e;background:#fff;color:#10235e;font:600 15px Hind,sans-serif;cursor:pointer}
.cl-tab.on{background:#10235e;color:#fff}
.cl-search{flex:1;min-width:200px;padding:10px 18px;border-radius:30px;border:2px solid #d9d3c3;font:inherit}
.cl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:22px}
.cl-in{animation:cl-in .6s ease both}
.cl-card{--x:50%;--y:50%;height:100%;display:flex;flex-direction:column;gap:10px;padding:26px;border-radius:16px;border:1px solid #d9d3c3;background:radial-gradient(220px circle at var(--x) var(--y),#29d9ff2e,transparent 70%),#fff;transition:transform .3s,box-shadow .3s,border-color .3s}
.cl-card:hover{transform:translateY(-10px);box-shadow:0 18px 36px #10235e26;border-color:#29d9ff}
.cl-icon{font-size:42px;width:max-content;transition:transform .4s cubic-bezier(.2,.8,.3,1.8)}
.cl-card:hover .cl-icon{transform:scale(1.25) rotate(-12deg)}
.cl-card h3{color:#10235e;font-size:20px}
.cl-card a{margin-top:auto;align-self:flex-start}
@keyframes cl-in{from{opacity:0;transform:translateY(40px) scale(.94)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.cl-in{animation:none}.cl-card,.cl-icon{transition:none}}
`;

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--y", e.clientY - r.top + "px");
};

export default function CourseList() {
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");

  // A link like /courses#tally opens that category
  useEffect(() => {
    const id = location.hash.slice(1);
    if (CATEGORIES.some(c => c.id === id)) setCat(id);
  }, []);

  const list = COURSES.filter(
    c => (cat === "all" || c.cat === cat) && c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <style>{css}</style>
      <div className="cl-bar">
        {[{ id: "all", name: "All" }, ...CATEGORIES].map(c => (
          <button key={c.id} className={"cl-tab" + (cat === c.id ? " on" : "")} onClick={() => setCat(c.id)}>{c.name}</button>
        ))}
        <input className="cl-search" placeholder="🔍 Search courses" aria-label="Search courses" value={query} onChange={e => setQuery(e.target.value)} />
      </div>

      {list.length === 0 && <p>No courses found.</p>}
      <div className="cl-grid">
        {list.map((c, i) => (
          <div className="cl-in" key={cat + c.name} style={{ animationDelay: `${i * 70}ms` }}>
            <article className="cl-card" onPointerMove={spot}>
              <span className="cl-icon" aria-hidden="true">{c.icon}</span>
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
