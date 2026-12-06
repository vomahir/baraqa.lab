"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * First visit per session: the orange dot appears, settles under the
 * bracket as it draws in, then the screen clears. ~1.1s in total.
 * Repeat visits, no-JS and reduced motion skip it via CSS (see globals.css).
 */
export function IntroLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem("bl-seen", "1");
    } catch {
      /* storage unavailable: loader simply plays again next time */
    }
  }, []);

  if (done) return null;

  return (
    <motion.div
      aria-hidden
      className="intro-loader fixed inset-0 z-[95] flex flex-col items-center justify-center gap-5 bg-cream"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 0.8, duration: 0.3, ease: EASE_OUT }}
      onAnimationComplete={() => setDone(true)}
    >
      <svg viewBox="0 0 120 100" className="w-24" fill="none">
        <motion.path
          d="M14 20 V58 H106 V20"
          stroke="#1E3B32"
          strokeWidth={14}
          strokeLinecap="square"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4, ease: EASE_OUT }}
        />
        <motion.circle
          cx={60}
          cy={86}
          r={9}
          fill="#D9822B"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={{ y: -46, scale: 0 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        />
      </svg>
      <motion.span
        className="text-xl font-semibold tracking-tight text-green"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.3, ease: EASE_OUT }}
      >
        baraqa<span className="text-orange">.</span>lab
      </motion.span>
    </motion.div>
  );
}
