import { useEffect } from "react";

const MAGNETIC = ".btn, .theme, .logo, .nav nav a, .picker button, .profiles a";
const CLICKABLE = "a, button, input, textarea";

// Cursor ring, magnetic buttons, hero glow and screenshot tilt.
export function usePointerEffects(ringRef) {
  useEffect(() => {
    if (
      !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return;

    const ring = ringRef.current;
    let mouse = { x: -100, y: -100 };
    let at = { x: -100, y: -100, w: 34, h: 34 };
    let magnet = null;
    let tilted = null;
    let frame;

    const release = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const flatten = () => {
      if (tilted) tilted.style.transform = "";
      tilted = null;
    };

    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      ring.classList.add("on");
      ring.classList.toggle("hover", !!e.target.closest(CLICKABLE));

      const found = e.target.closest(MAGNETIC);
      if (found !== magnet) release();
      magnet = found;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const [ox, oy] = (magnet.style.translate || "0 0")
          .split(" ")
          .map((v) => parseFloat(v) || 0);
        const dx = e.clientX - (r.left - ox + r.width / 2);
        const dy = e.clientY - (r.top - oy + r.height / 2);
        magnet.style.translate = `${dx * 0.25}px ${dy * 0.35}px`;
      }

      const hero = e.target.closest(".hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", e.clientX - r.left + "px");
        hero.style.setProperty("--my", e.clientY - r.top + "px");
      }

      const shot = e.target.closest(".window");
      if (shot !== tilted) flatten();
      tilted = shot;
      if (tilted) {
        const r = tilted.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tilted.style.transform = `perspective(1200px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`;
      }
    };

    const leave = () => {
      ring.classList.remove("on");
      release();
      flatten();
    };

    // The ring trails the mouse, and wraps itself around a magnetic button.
    const draw = () => {
      let goal = { x: mouse.x, y: mouse.y, w: 34, h: 34 };
      let radius = "65px";
      if (magnet?.isConnected) {
        const r = magnet.getBoundingClientRect();
        goal = {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          w: r.width + 12,
          h: r.height + 12,
        };
      }
      for (const key in at) at[key] += (goal[key] - at[key]) * 0.22;
      ring.style.width = at.w + "px";
      ring.style.height = at.h + "px";
      ring.style.borderRadius = radius;
      ring.style.transform = `translate(${at.x - at.w / 2}px, ${at.y - at.h / 2}px)`;
      frame = requestAnimationFrame(draw);
    };
    draw();

    addEventListener("pointermove", move);
    addEventListener("scroll", release, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", release);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [ringRef]);
}
