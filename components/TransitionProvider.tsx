"use client";

import { animate } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

const COVER_S = 0.45;
const REVEAL_S = 0.5;

const circle = (r: number, x: number, y: number) =>
  `circle(${r}px at ${x}px ${y}px)`;

/**
 * Page transition: an orange dot grows from the clicked link until it fills
 * the screen, the route changes underneath, then the dot shrinks away.
 *
 * Instead of relying on App Router exit animations (which are unreliable),
 * internal link clicks are intercepted in the capture phase: we play the cover,
 * call router.push, and play the reveal when the pathname actually changes.
 * Any failure falls back to a timed reveal, so the screen can never stay covered.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);
  const failsafe = useRef<number | undefined>(undefined);

  const reveal = useCallback(() => {
    const el = overlay.current;
    if (!el || !covered.current) return;
    window.clearTimeout(failsafe.current);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const r = Math.hypot(w, h);
    animate(0, 1, {
      duration: REVEAL_S,
      ease: "easeOut",
      onUpdate: (t) => {
        el.style.clipPath = circle(r * (1 - t), w / 2, h / 2);
      },
      onComplete: () => {
        el.style.visibility = "hidden";
        covered.current = false;
        busy.current = false;
      },
    });
  }, []);

  // New route committed: shrink the dot to reveal it.
  useEffect(() => {
    if (!covered.current) return;
    const id = window.setTimeout(reveal, 80);
    return () => window.clearTimeout(id);
  }, [pathname, reveal]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same page (hash jumps, query changes): let the browser/Next handle it.
      if (url.pathname === window.location.pathname) return;
      if (busy.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const el = overlay.current;
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;

      const rect = a.getBoundingClientRect();
      const x = e.detail === 0 ? rect.left + rect.width / 2 : e.clientX;
      const y = e.detail === 0 ? rect.top + rect.height / 2 : e.clientY;
      const r = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      el.style.visibility = "visible";
      el.style.clipPath = circle(0, x, y);
      animate(0, 1, {
        duration: COVER_S,
        ease: "easeIn",
        onUpdate: (t) => {
          el.style.clipPath = circle(r * t, x, y);
        },
        onComplete: () => {
          covered.current = true;
          router.push(url.pathname + url.search + url.hash);
          failsafe.current = window.setTimeout(reveal, 2500);
        },
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, reveal]);

  return (
    <>
      {children}
      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] bg-orange"
        style={{ visibility: "hidden", clipPath: "circle(0px at 50% 50%)" }}
      />
    </>
  );
}
