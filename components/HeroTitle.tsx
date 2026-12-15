"use client";
import { useRef, type PointerEvent } from "react";

const TEXT = "Learn Tally. Run your accounts with confidence.";
const RADIUS = 110; // mouse ka asar kitni door tak

export default function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  const letters = () => ref.current?.querySelectorAll<HTMLElement>("[data-l]") ?? [];

  const move = (e: PointerEvent) => {
    const h = ref.current!.getBoundingClientRect();
    const mx = e.clientX - h.left;
    const my = e.clientY - h.top;
    letters().forEach(el => {
      const dx = el.offsetLeft + el.offsetWidth / 2 - mx;
      const dy = el.offsetTop + el.offsetHeight / 2 - my;
      const f = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
      el.style.transform = f ? `translateY(${-18 * f}px) rotate(${(dx < 0 ? -18 : 18) * f}deg) scale(${1 + 0.15 * f})` : "";
      el.style.color = f > 0.35 ? "#ffa23f" : "";
    });
  };

  const reset = () => letters().forEach(el => { el.style.transform = ""; el.style.color = ""; });

  return (
    <h1 ref={ref} aria-label={TEXT} onPointerMove={move} onPointerLeave={reset} style={{ position: "relative", cursor: "default" }}>
      {TEXT.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true">
          <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {Array.from(word).map((c, i) => (
              <span key={i} data-l="" style={{ display: "inline-block", transition: "transform .35s cubic-bezier(.2,.8,.3,1.8), color .25s" }}>{c}</span>
            ))}
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}