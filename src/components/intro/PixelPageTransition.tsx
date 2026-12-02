import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

/**
 * Pixel page transition — ported from the CricSight intelligence build.
 *
 * The original ran a 48-block stagger but unmounted the overlay at 550ms while
 * the last block finished at ~774ms, so the wipe was sliced off mid-flight.
 * That is the "not quite smooth" feeling: the curtain never lands.
 *
 * This version budgets the whole move to 420ms with the fade overlapping the
 * tail of the fill, so there is no dead air:
 *
 *   0ms     blocks begin filling along a diagonal
 *   ~108ms  last block starts
 *   ~288ms  last block filled
 *   240ms   overlay starts fading out (overlaps the tail)
 *   420ms   unmounted; new route already painted underneath
 */

const COLS = 8;
const ROWS = 5;
const STAGGER_S = 0.0075;
const BLOCK_S = 0.17;
const FADE_START_MS = 250;
const FADE_MS = 150;
const TOTAL_MS = 420;

export function PixelPageTransition() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const path = location.pathname;
  const previousPath = useRef(path);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    if (previousPath.current === path) return;
    previousPath.current = path;

    setActive(true);
    const stop = window.setTimeout(() => setActive(false), TOTAL_MS);
    return () => window.clearTimeout(stop);
  }, [path, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="pixel-wipe"
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.1, ease: "linear" } }}
        >
          <div
            className="grid h-full w-full"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
            }}
          >
            {Array.from({ length: COLS * ROWS }).map((_, i) => {
              const col = i % COLS;
              const row = Math.floor(i / COLS);
              // Diagonal sweep, top-left toward bottom-right.
              const delay = (col + row) * STAGGER_S;

              return (
                <motion.div
                  key={i}
                  className="bg-[var(--foreground)] will-change-transform"
                  style={{
                    transformOrigin: row % 2 === 0 ? "top" : "bottom",
                    // overlap neighbours so the curtain has no hairline seams
                    scale: 1.004,
                  }}
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{
                    scaleY: 1,
                    opacity: 1,
                    transition: { delay, duration: BLOCK_S, ease: [0.22, 1, 0.36, 1] },
                  }}
                />
              );
            })}
          </div>

          {/* Settle the curtain once the wave has landed, overlapping its tail. */}
          <motion.div
            className="absolute inset-0 bg-[var(--foreground)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: FADE_START_MS / 1000, duration: FADE_MS / 1000, ease: "linear" }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
