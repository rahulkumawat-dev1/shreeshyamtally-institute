"use client";
import { useEffect, useState } from "react";
import { QUIZ } from "../lib/quiz";

const css = `
.qz-btn{position:fixed;right:20px;bottom:84px;z-index:40;width:74px;height:74px;border-radius:50%;background:#071a52;border:3px solid #29d9ff;font-size:36px;cursor:pointer}
.qz-btn{animation:qz-dance 1.6s ease-in-out infinite}
.qz-hi{position:fixed;right:16px;bottom:170px;z-index:40;background:#fff;color:#10235e;border:0;border-radius:16px;padding:10px 14px;font:700 15px Hind,sans-serif;box-shadow:0 6px 18px #0004;cursor:pointer}
@keyframes qz-dance{0%,100%{transform:translateY(0) rotate(0)}20%{transform:translateY(-10px) rotate(-12deg)}40%{transform:translateY(0) rotate(10deg)}60%{transform:translateY(-6px) rotate(-8deg)}80%{transform:translateY(0) rotate(6deg)}}
@media(prefers-reduced-motion:reduce){.qz-btn{animation:none}}
.qz{position:fixed;right:16px;bottom:170px;z-index:40;width:min(320px,calc(100vw - 32px));max-height:calc(100vh - 190px);overflow:auto;background:#fff;color:#10235e;border:2px solid #29d9ff;border-radius:18px;box-shadow:0 10px 30px #0004}
.qz-head{display:flex;justify-content:space-between;align-items:center;background:#071a52;color:#fff;padding:14px 16px;font-weight:700}
.qz-head button{background:none;border:0;color:#fff;font-size:24px;cursor:pointer}
.qz-body{padding:16px}
.qz-opt{display:block;width:100%;text-align:left;margin-top:8px;padding:10px 12px;border-radius:10px;border:1px solid #d5e2f5;background:#f5f9ff;color:#10235e;font:inherit;font-size:15px;cursor:pointer}
.qz-opt.ok{background:#e4f6e8;border-color:#2e9a4d}
.qz-opt.no{background:#fdeaea;border-color:#d64545}
.qz-next{margin-top:12px;width:100%;padding:10px;border:0;border-radius:10px;background:#29d9ff;color:#071a52;font-weight:700;cursor:pointer}
`;

export default function Quiz() {
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = n >= QUIZ.length;
  const [cat, q, a, b, c, d, ans] = (QUIZ[n] ?? "").split("|");

  // Jawab ke 2 second baad agla sawaal
  useEffect(() => {
    if (pick === null) return;
    const timer = setTimeout(() => {
      setN(v => v + 1);
      setPick(null);
    }, 2000);
    return () => clearTimeout(timer);
  }, [pick]);

  const choose = (i: number) => {
    setPick(i);
    if (i === Number(ans)) setScore(score + 1);
  };
  const restart = () => { setN(0); setPick(null); setScore(0); };

  return (
    <>
      <style>{css}</style>
      {open && (
        <div className="qz" role="dialog" aria-label="JAYNEXA Quiz">
          <div className="qz-head">
            <span>🎯 JAYNEXA Quiz</span>
            <button aria-label="Band karein" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="qz-body">
            {done ? (
              <>
                <p>Quiz poora hua! Aapka score: <b>{score} / {QUIZ.length}</b></p>
                <button className="qz-next" onClick={restart}>Dobara khelein</button>
              </>
            ) : (
              <>
                <small>Question {n + 1} / {QUIZ.length}</small>
                <p style={{ color: "#0aa3c2", fontWeight: 700 }}>📚 {cat}</p>
                <p style={{ fontWeight: 700 }}>{q}</p>
                {[a, b, c, d].map((text, i) => (
                  <button
                    key={`${n}-${i}`}
                    disabled={pick !== null}
                    onClick={() => choose(i)}
                    className={"qz-opt" + (pick === null ? "" : i === Number(ans) ? " ok" : i === pick ? " no" : "")}
                  >
                    {"ABCD"[i]}. {text}
                  </button>
                ))}
                {pick !== null && (
                  <p role="status" style={{ marginTop: 12, fontWeight: 700 }}>
                    {pick === Number(ans) ? "✅ Sahi jawab!" : `❌ Galat jawab! Sahi answer: ${[a, b, c, d][Number(ans)]}`}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
      {!open && (
        <button className="qz-hi" onClick={() => setOpen(true)}>Hii 👋 Quiz kheloge?</button>
      )}
      <button className="qz-btn" aria-label="Quiz kholein" onClick={() => setOpen(!open)}>🤖</button>
    </>
  );
}