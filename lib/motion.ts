/** Shared easing so every animation on the site feels the same. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/** Page transition: one orange dot grows to fill the screen, then shrinks away. */
export const TRANSITION = {
  color: "#D9822B",
  coverSeconds: 0.45,
  revealSeconds: 0.45,
  /** Wait for the new route to paint before revealing. */
  routeWaitMs: 40,
  /** If the route hasn't committed by now, reveal anyway (slow route). */
  routeFailsafeMs: 1200,
  /** Absolute limit from the click: the screen is always released by then. */
  watchdogMs: 2500,
} as const;
