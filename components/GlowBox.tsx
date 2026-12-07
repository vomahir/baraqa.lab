"use client";

import { useEffect, useRef } from "react";

/**
 * Dark green call-to-action surface with a live soft light.
 *
 *  - Fine pointer: a wide, soft glow follows the pointer with gentle easing,
 *    fading in on enter and out on leave (CSS .cta-glow-pointer).
 *  - Idle / touch: a very slow, linear, one-direction drift of a similar glow
 *    (CSS .cta-glow-idle), paused whenever the box is off screen or the pointer
 *    glow is in charge, so it resumes smoothly.
 *  - Reduced motion: static glow, no tracking, no drift.
 *
 * Only transform and opacity are animated. Strengths and speeds: see the
 * "CTA GLOW" block in globals.css, and EASE below.
 */

/** Pointer glow easing: fraction of the remaining distance covered per frame. */
const EASE = 0.07;

export function GlowBox({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const g = glow.current;
    if (!el || !g) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.glow = "static";
      return;
    }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let onScreen = false;
    let inside = false;
    let raf = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let stopTimer = 0;

    const setRun = () => {
      el.dataset.run = onScreen ? "true" : "false";
    };

    const tick = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      g.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    const startLoop = () => {
      window.clearTimeout(stopTimer);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      setRun();
      if (!onScreen) stopLoop();
      else if (inside) startLoop();
    });
    io.observe(el);

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      inside = true;
      local(e);
      x = tx;
      y = ty; // appears under the pointer, then trails it
      g.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      el.dataset.pointer = "true";
      if (onScreen) startLoop();
    };
    const onMove = (e: PointerEvent) => {
      if (!inside) return;
      local(e);
    };
    const onLeave = () => {
      inside = false;
      el.dataset.pointer = "false";
      // Let the fade finish, then stop the loop.
      stopTimer = window.setTimeout(stopLoop, 700);
    };

    if (fine) {
      el.addEventListener("pointerenter", onEnter, { passive: true });
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave, { passive: true });
    }

    return () => {
      io.disconnect();
      stopLoop();
      window.clearTimeout(stopTimer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={box}
      data-run="false"
      data-pointer="false"
      className={`cta-glow-box relative isolate overflow-hidden ${className}`}
    >
      <div aria-hidden className="cta-glow">
        <div className="cta-glow-idle" />
        <div ref={glow} className="cta-glow-pointer" />
      </div>
      {children}
    </div>
  );
}
