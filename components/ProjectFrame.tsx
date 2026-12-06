"use client";

import { animate, useInView } from "motion/react";
import type { AnimationPlaybackControls } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";

const W = 1470;
const H = 779;

function FrameImage({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex w-full flex-col items-center justify-center gap-1 border-b border-green/10 bg-sage text-center text-green"
        style={{ aspectRatio: `${W} / ${H}` }}
      >
        <span className="text-sm font-medium">{alt}</span>
        <span className="text-xs opacity-60">Screenshot coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={W}
      height={H}
      sizes="(min-width: 1024px) 620px, 100vw"
      loading="eager"
      priority={priority}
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
 * Hover (mouse) scrolls through them; on touch devices the stack scrolls
 * slowly once it comes into view. Reduced motion: no auto-scroll, the
 * viewport is manually scrollable instead (see globals.css).
 */
export function ProjectFrame({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const control = useRef<AnimationPlaybackControls | null>(null);
  const inView = useInView(viewport, { amount: 0.7 });

  const scrollTo = (target: number, duration: number) => {
    const el = viewport.current;
    if (!el) return;
    control.current?.stop();
    control.current = animate(el.scrollTop, target, {
      duration,
      ease: "easeInOut",
      onUpdate: (v) => {
        el.scrollTop = v;
      },
    });
  };

  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const maxScroll = () => {
    const el = viewport.current;
    return el ? el.scrollHeight - el.clientHeight : 0;
  };

  const onEnter = () => {
    if (reduced()) return;
    const max = maxScroll();
    scrollTo(max, Math.max(1.2, max / 320));
  };
  const onLeave = () => {
    if (reduced()) return;
    scrollTo(0, 0.6);
  };

  // Touch devices: scroll slowly once when the frame is mostly on screen.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    if (reduced()) return;
    if (inView) {
      const max = el.scrollHeight - el.clientHeight;
      control.current?.stop();
      control.current = animate(el.scrollTop, max, {
        duration: Math.max(4, max / 60),
        ease: "linear",
        onUpdate: (v) => {
          el.scrollTop = v;
        },
      });
    } else {
      control.current?.stop();
      el.scrollTop = 0;
    }
    return () => control.current?.stop();
  }, [inView]);

  return (
    <div className="overflow-hidden rounded-xl border border-green/15 bg-white shadow-[0_24px_60px_-28px_rgba(30,59,50,0.45)]">
      <div className="flex items-center gap-3 border-b border-green/10 bg-[#ebe5da] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-green/20" />
        </div>
        <div className="mx-auto w-full max-w-[60%] truncate rounded-md bg-cream px-3 py-1 text-center text-[11px] text-green/60">
          {project.title}
        </div>
        <div className="w-10" aria-hidden />
      </div>

      <div className="relative">
        <div
          ref={viewport}
          className="frame-viewport aspect-[16/10] overflow-hidden bg-sage"
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          onTouchStart={() => control.current?.stop()}
        >
          {project.images.map((img, i) => (
            <FrameImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              priority={priority && i === 0}
            />
          ))}
        </div>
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
