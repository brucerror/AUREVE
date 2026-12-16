"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export interface SoftBlurInProps {
  children: string;
  className?: string;
  /** Delay before the animation starts, in milliseconds. */
  delay?: number;
  /** Per-character stagger, in milliseconds. */
  stagger?: number;
  /** Animate only once the text scrolls into view. */
  triggerOnView?: boolean;
}

const DURATION_S = 0.65;
const MS = 1000;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Per-character fade-in with gentle blur and upward motion.
 * Groups characters by word so responsive wrapping never splits a word mid-line.
 */
export function SoftBlurIn({
  children,
  className = "",
  delay = 0,
  stagger = 16,
  triggerOnView = false,
}: SoftBlurInProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;

  const words = children.split(" ");
  let runningCharIndex = 0;

  return (
    <span aria-label={children} className={className} ref={ref}>
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        const wordStartIdx = runningCharIndex;
        runningCharIndex += chars.length + 1;

        return (
          <span
            key={`${wordIdx}-${word}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const globalIdx = wordStartIdx + charIdx;
              return (
                <motion.span
                  key={charIdx}
                  animate={play ? { filter: "blur(0px)", opacity: 1, y: 0 } : undefined}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { filter: "blur(6px)", opacity: 0, y: 10 }
                  }
                  style={{ display: "inline-block", whiteSpace: "pre", willChange: "transform, opacity, filter" }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          delay: delay / MS + (globalIdx * stagger) / MS,
                          duration: DURATION_S,
                          ease: EASE,
                        }
                  }
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIdx < words.length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </span>
  );
}
