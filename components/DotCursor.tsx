"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary";

/**
 * Areas where the page can't see the mouse (iframes such as the Cal.com embed).
 * Mark any wrapper with data-native-cursor and the dot hides inside it,
 * leaving the native cursor in charge. Iframes are covered automatically.
 */
const NATIVE = "[data-native-cursor], iframe";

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
    let native = false; // pointer is over a native-cursor area

    const tick = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (native) return;
      if (started) el.style.opacity = "1";
      if (!started) {
        started = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
        raf = requestAnimationFrame(tick);
      }
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.(NATIVE)) {
        // Entering an iframe or embed: hide the dot, the native cursor takes over.
        native = true;
        el.style.opacity = "0";
        return;
      }
      if (native) {
        // Back on the page: reappear exactly at the pointer, with no stale trail.
        native = false;
        tx = x = e.clientX;
        ty = y = e.clientY;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (started) el.style.opacity = "1";
      }
      const hit = target?.closest?.(INTERACTIVE);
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
      if (started && !native) el.style.opacity = "1";
    };
    // Pointer left the window (including from inside an iframe): no frozen dot.
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", onLeave);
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
