"use client";
import { useEffect } from "react";
import { SITE } from "../lib/site";

const PHONE = SITE.waNumber; // lib/site.ts me set karein

export default function HomeEffects() {
  useEffect(() => {
    const ac = new AbortController();
    const opt = { signal: ac.signal };
    const frames: Record<string, number> = {};
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    // Voucher count-up
    const start = performance.now();
    all(".amt").forEach((el, i) => {
      const target = Number(el.dataset.n);
      const tick = (now: number) => {
        const p = reduce ? 1 : Math.max(0, Math.min((now - start) / 1400, 1));
        el.textContent = "Rs " + Math.round(target * p).toLocaleString("en-IN");
        if (p < 1) frames["amt" + i] = requestAnimationFrame(tick);
        else if (el.parentElement?.classList.contains("cr")) {
          const bal = document.getElementById("bal")!;
          bal.textContent = "Dr = Cr. The entry is balanced!";
          bal.classList.add("ok");
        }
      };
      tick(start);
    });

    // WhatsApp enquiry
    document.getElementById("form")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target as HTMLFormElement);
      const msg = `Hello, my name is ${f.get("name")}. I would like to know more about the ${f.get("course")} course (${f.get("dur")}). My number: ${f.get("phone")}`;
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
    }, opt);

    // Hero dot spring
    const hero = document.querySelector<HTMLElement>(".hero.big")!;
    const canvas = document.getElementById("hero-dots") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    let dots: { ox: number; oy: number; x: number; y: number; vx: number; vy: number }[] = [];
    let w = 0, h = 0;
    const mouse = { x: -1000, y: -1000, on: false };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(125, 210, 255, 0.38)";
      dots.forEach(d => { ctx.beginPath(); ctx.arc(d.x, d.y, 1.35, 0, Math.PI * 2); ctx.fill(); });
    };
    const resize = () => {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = 12; y < h; y += 24)
        for (let x = 12; x < w; x += 24) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
      draw();
    };
    const animate = () => {
      dots.forEach(d => {
        if (mouse.on) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
          if (dist < 115 && dist > 0) {
            const force = (1 - dist / 115) * 12;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }
        d.vx = (d.vx + (d.ox - d.x) * 0.055) * 0.82;
        d.vy = (d.vy + (d.oy - d.y) * 0.055) * 0.82;
        d.x += d.vx; d.y += d.vy;
      });
      draw();
      frames.dots = requestAnimationFrame(animate);
    };
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
    }, opt);
    hero.addEventListener("pointerleave", () => { mouse.on = false; }, opt);
    window.addEventListener("resize", resize, opt);
    resize();
    if (!reduce) animate();

    // Magnetic buttons
    if (!reduce) all(".btn, button, .nav a").forEach(el => {
      const set = (x: number, y: number, rw = 1, rh = 1) => {
        el.style.setProperty("--mx", x * 0.22 + "px");
        el.style.setProperty("--my", y * 0.22 + "px");
        el.style.setProperty("--rx", (y / rh) * -8 + "deg");
        el.style.setProperty("--ry", (x / rw) * 8 + "deg");
        el.querySelectorAll<HTMLElement>(".magnetic-label").forEach(l => {
          l.style.setProperty("--lx", x * 0.35 + "px");
          l.style.setProperty("--ly", y * 0.35 + "px");
        });
      };
      el.addEventListener("pointermove", e => {
        if (e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        set(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2, r.width, r.height);
      }, opt);
      el.addEventListener("pointerleave", () => {
        set(0, 0);
        el.classList.remove("magnetic-reset");
        void el.offsetWidth;
        el.classList.add("magnetic-reset");
        setTimeout(() => el.classList.remove("magnetic-reset"), 600);
      }, opt);
    });

    // Text scramble
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    all(".hero.big .ticks li").forEach((el, i) => {
      const text = el.textContent!.trim();
      const key = "scramble" + i;
      el.addEventListener("mouseenter", () => {
        cancelAnimationFrame(frames[key]);
        const t0 = performance.now();
        const run = (now: number) => {
          const p = Math.max(0, Math.min((now - t0) / 700, 1));
          const done = Math.floor(p * text.length);
          el.textContent = Array.from(text, (c, n) =>
            c === " " || n < done ? c : chars[Math.floor(Math.random() * chars.length)]).join("");
          if (p < 1) frames[key] = requestAnimationFrame(run);
        };
        run(t0);
      }, opt);
      el.addEventListener("mouseleave", () => { cancelAnimationFrame(frames[key]); el.textContent = text; }, opt);
    });

    // Voucher 3D tilt + glare
    const card = document.querySelector<HTMLElement>(".hero.big .voucher");
    if (card && !reduce) {
      const set = (k: string, v: string) => card.style.setProperty(k, v);
      card.addEventListener("pointermove", e => {
        if (e.pointerType === "touch") return;
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        set("--tiltX", (y / r.height - 0.5) * -24 + "deg");
        set("--tiltY", (x / r.width - 0.5) * 24 + "deg");
        set("--glareX", (x / r.width) * 100 + "%");
        set("--glareY", (y / r.height) * 100 + "%");
        set("--glareOpacity", "1");
      }, opt);
      card.addEventListener("pointerleave", () => {
        set("--tiltX", "0deg"); set("--tiltY", "0deg"); set("--glareOpacity", "0");
      }, opt);
    }

    return () => { ac.abort(); Object.values(frames).forEach(cancelAnimationFrame); };
  }, []);

  return null;
}