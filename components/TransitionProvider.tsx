"use client";

import { animate } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { EASE_IN_OUT, EASE_OUT, TRANSITION } from "@/lib/motion";

const { coverSeconds, revealSeconds, routeWaitMs, routeFailsafeMs, watchdogMs } =
  TRANSITION;

const circle = (r: number, x: number, y: number) =>
  `circle(${r}px at ${x}px ${y}px)`;

/**
 * Page transition: an orange dot grows from the clicked link until the whole
 * screen is orange. The route changes underneath, then the dot shrinks away.
 * The colour never changes. Colour and timings live in TRANSITION (lib/motion.ts). Internal link clicks are intercepted in the
 * capture phase instead of relying on App Router exit animations, which are
 * unreliable. Several independent timers make sure it can never stay covered.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const anim = useRef<{ stop: () => void } | null>(null);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  /** Hard reset: always safe to call. */
  const reset = useCallback(() => {
    clearTimers();
    anim.current?.stop();
    anim.current = null;
    if (overlay.current) overlay.current.style.visibility = "hidden";
    covered.current = false;
    busy.current = false;
  }, []);

  const reveal = useCallback(() => {
    const el = overlay.current;
    if (!el || !covered.current) return;
    clearTimers();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const r = Math.hypot(w, h);
    anim.current = animate(0, 1, {
      duration: revealSeconds,
      ease: EASE_OUT,
      onUpdate: (t) => {
        el.style.clipPath = circle(r * (1 - t), w / 2, h / 2);
      },
      onComplete: reset,
    });
    // Reveal itself is guarded too.
    timers.current.push(window.setTimeout(reset, revealSeconds * 1000 + 400));
  }, [reset]);

  // New route committed: shrink the cover to reveal it.
  useEffect(() => {
    if (!covered.current) return;
    const id = window.setTimeout(reveal, routeWaitMs);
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

      // Watchdog: whatever happens, the screen is released.
      timers.current.push(window.setTimeout(reset, watchdogMs));

      el.style.visibility = "visible";
      el.style.clipPath = circle(0, x, y);
      anim.current = animate(0, 1, {
        duration: coverSeconds,
        ease: EASE_IN_OUT,
        onUpdate: (t) => {
          el.style.clipPath = circle(r * t, x, y);
        },
        onComplete: () => {
          covered.current = true;
          try {
            router.push(url.pathname + url.search + url.hash);
          } catch {
            reset();
            return;
          }
          timers.current.push(window.setTimeout(reveal, routeFailsafeMs));
        },
      });
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      reset();
    };
  }, [router, reveal, reset]);

  // Returning to a backgrounded tab: never resume stuck.
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible" && covered.current) reveal();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [reveal]);

  return (
    <>
      {children}
      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{
          visibility: "hidden",
          backgroundColor: TRANSITION.color,
          clipPath: "circle(0px at 50% 50%)",
        }}
      />
    </>
  );
}
