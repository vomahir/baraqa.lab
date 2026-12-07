"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary";

/**
 * Areas where the page can't see the mouse (iframes such as the Cal.com embed)
 * or where the native cursor must stay (text fields). Mark any wrapper with
 * data-native-cursor and the dot hides inside it. Iframes are covered automatically.
 */
const NATIVE =
  "[data-native-cursor], iframe, textarea, [contenteditable='true'], input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit'])";

/** Added to <html> only while the dot is live; globals.css hides the native cursor with it. */
const HIDE_NATIVE = "cursor-hidden";

/**
 * The orange dot cursor. Fine-pointer devices only.
 *
 * Position is written straight from the pointermove handler (no rAF loop,
 * no easing, no transitions), so the dot sits exactly on the pointer. Two
 * elements keep concerns apart: the outer one only ever changes its
 * translate3d position; the inner one only scales (hover growth). Hover
 * state is decided from the element currently under the pointer.
 */
export function DotCursor() {
  const pos = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pos.current;
    const inner = dot.current;
    if (!el || !inner) return;
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches) return;

    const root = document.documentElement;
    let native = false; // pointer is over a native-cursor area
    let visible = false;
    let lastTarget: Element | null = null;
    let grown = false;

    // Show/hide is instant: no transition on the position element.
    const show = () => {
      visible = true;
      el.style.visibility = "visible";
      root.classList.add(HIDE_NATIVE);
    };
    const hide = () => {
      visible = false;
      el.style.visibility = "hidden";
      root.classList.remove(HIDE_NATIVE);
    };

    const setGrown = (on: boolean) => {
      if (on === grown) return;
      grown = on;
      inner.style.transform = on
        ? "translate(-50%, -50%) scale(3.4)"
        : "translate(-50%, -50%) scale(1)";
      inner.style.opacity = on ? "0.35" : "1";
    };

    // Decide state from what is under the pointer right now.
    const evaluate = (target: Element | null) => {
      if (target === lastTarget) return;
      lastTarget = target;
      if (target?.closest?.(NATIVE)) {
        native = true;
        hide();
        return;
      }
      const wasNative = native;
      native = false;
      if (wasNative && !visible) show();
      setGrown(!!target?.closest?.(INTERACTIVE));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // Exact pointer position, written immediately.
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      evaluate(e.target as Element | null);
      if (!native && !visible) show();
    };

    // Entering an iframe/embed produces no pointermove in the page, so react
    // to pointerover on the element as well. Instant, no delay.
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      evaluate(e.target as Element | null);
      if (!native && !visible) show();
    };

    // Keyboard use: get out of the way so focus is never obscured.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" && visible) hide();
    };
    // Pointer left the window (including from inside an iframe): native cursor returns.
    const onLeave = () => {
      lastTarget = null;
      if (visible) hide();
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) onLeave();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", onLeave);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove(HIDE_NATIVE);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", onLeave);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={pos}
      aria-hidden
      className="dot-cursor pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ visibility: "hidden", willChange: "transform" }}
    >
      <div
        ref={dot}
        className="pointer-events-none h-2.5 w-2.5 rounded-full bg-orange transition-[transform,opacity] duration-[180ms] ease-out"
        style={{ transform: "translate(-50%, -50%)", willChange: "transform" }}
      />
    </div>
  );
}
