"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary";

/**
 * A small orange dot that trails the pointer. Fine-pointer devices only;
 * the native cursor stays visible so nothing is lost for the visitor.
 * Everything is imperative (refs + rAF) so the page never re-renders on move.
 */
export function DotCursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    const dot = inner.current;
    if (!el || !dot) return;
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduce ? 1 : 0.16;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let started = false;

    const tick = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      if (started) el.style.opacity = "1";
      tx = e.clientX;
      ty = e.clientY;
      if (!started) {
        started = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
        raf = requestAnimationFrame(tick);
      }
    };
    const onOver = (e: MouseEvent) => {
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      dot.style.transform = hit ? "translate(-50%, -50%) scale(3.4)" : "translate(-50%, -50%) scale(1)";
      dot.style.opacity = hit ? "0.35" : "1";
    };
    // Keyboard use: get out of the way so focus is never obscured.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") el.style.opacity = "0";
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    const onEnter = () => {
      if (started) el.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div
      ref={outer}
      aria-hidden
      className="dot-cursor pointer-events-none fixed left-0 top-0 z-[100] opacity-0 transition-opacity duration-300"
    >
      <div
        ref={inner}
        className="h-2.5 w-2.5 rounded-full bg-orange transition-[transform,opacity] duration-300 ease-out"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </div>
  );
}
