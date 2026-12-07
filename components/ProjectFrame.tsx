"use client";

import { animate, useInView } from "motion/react";
import type { AnimationPlaybackControls } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { EASE_IN_OUT } from "@/lib/motion";

const W = 1470;
const H = 779;
const ratio = { aspectRatio: `${W} / ${H}` };

/** Hover scroll speed in px/s: unhurried, so duration grows with the stack. */
const HOVER_SPEED = 280;
const TOUCH_SPEED = 63;

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

function Placeholder({ label }: { label?: string }) {
  return (
    <div
      className="flex w-full flex-col items-center justify-center gap-1 border-b border-green/10 bg-sage text-center text-green"
      style={ratio}
    >
      {label && (
        <>
          <span className="text-sm font-medium">{label}</span>
          <span className="text-xs opacity-75">Screenshot coming soon</span>
        </>
      )}
    </div>
  );
}

function FrameImage({
  src,
  alt,
  sizes,
  priority,
  lazy,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  lazy?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Placeholder label={alt} />;

  return (
    <Image
      src={src}
      alt={alt}
      width={W}
      height={H}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : lazy ? "lazy" : "eager"}
      draggable={false}
      onError={() => setFailed(true)}
      ref={(img) => {
        // Catches images that failed before hydration.
        if (img && img.complete && img.naturalWidth === 0) setFailed(true);
      }}
      className="block h-auto w-full select-none"
    />
  );
}

/**
 * A project shown as a real website: images stacked inside a browser window.
 * Hover or keyboard focus scrolls through them; on touch devices the stack
 * scrolls slowly once when it comes into view. With reduced motion there is
 * no automatic scrolling and the viewport is manually scrollable instead.
 * Only the first image loads up front; the rest load as the frame nears the
 * viewport.
 */
export function ProjectFrame({
  project,
  sizes = "(min-width: 1024px) 640px, calc(100vw - 48px)",
  priority,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const control = useRef<AnimationPlaybackControls | null>(null);
  const near = useInView(frame, { once: true, margin: "300px 0px" });
  const inView = useInView(viewport, { amount: 0.7 });

  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stop = () => {
    control.current?.stop();
    control.current = null;
  };

  const scrollTo = (target: number, duration: number) => {
    const el = viewport.current;
    if (!el) return;
    stop();
    control.current = animate(el.scrollTop, target, {
      duration,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        el.scrollTop = v;
      },
    });
  };

  const start = () => {
    const el = viewport.current;
    if (!el || reduced()) return;
    const max = el.scrollHeight - el.clientHeight;
    const remaining = Math.max(0, max - el.scrollTop);
    if (remaining < 4) return;
    scrollTo(max, clamp(remaining / HOVER_SPEED, 1.2, 6));
  };

  // Stops immediately, then eases back to the top.
  const end = () => {
    const el = viewport.current;
    if (!el || reduced()) return;
    stop();
    if (el.scrollTop < 4) return;
    scrollTo(0, clamp(el.scrollTop / 600, 0.4, 0.9));
  };

  // Touch devices: scroll slowly once when the frame is mostly on screen.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    if (reduced()) return;
    if (inView) {
      const max = el.scrollHeight - el.clientHeight;
      stop();
      control.current = animate(el.scrollTop, max, {
        duration: clamp(max / TOUCH_SPEED, 4.5, 10),
        ease: EASE_IN_OUT,
        onUpdate: (v) => {
          el.scrollTop = v;
        },
      });
    } else {
      stop();
      el.scrollTop = 0;
    }
    return stop;
  }, [inView]);

  return (
    <div
      ref={frame}
      className="overflow-hidden rounded-xl border border-green/15 bg-white shadow-[0_24px_60px_-28px_rgba(30,59,50,0.45)]"
    >
      <div className="flex items-center gap-3 border-b border-green/10 bg-[#ebe5da] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
        </div>
        <div className="mx-auto w-full max-w-[60%] truncate rounded-md bg-cream px-3 py-1 text-center text-[11px] text-green/75">
          {project.title}
        </div>
        <div className="w-10" aria-hidden />
      </div>

      <div className="relative">
        <div
          ref={viewport}
          role="region"
          tabIndex={0}
          aria-label={`${project.title} website preview. Scrolls on hover or focus.`}
          className="frame-viewport aspect-[16/10] overflow-hidden bg-sage focus-visible:outline-offset-[-4px]"
          onMouseEnter={start}
          onMouseLeave={end}
          onFocus={start}
          onBlur={end}
          onTouchStart={stop}
        >
          {project.images.map((img, i) =>
            i === 0 || near ? (
              <FrameImage
                key={img.src}
                src={img.src}
                alt={img.alt}
                sizes={sizes}
                priority={priority && i === 0}
                lazy={i === 0}
              />
            ) : (
              <Placeholder key={img.src} />
            ),
          )}
        </div>
        {/* Glass label: sits over the screenshot, so the blur has real colour behind it. */}
        <span
          className="glass pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-green"
          style={{ background: "rgba(247, 243, 235, 0.86)" }}
        >
          {project.category}
        </span>
      </div>
    </div>
  );
}
