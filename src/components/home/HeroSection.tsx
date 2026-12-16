"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button, DisplayHeading, Eyebrow, BodyText } from "@/components/ui";
import { SparklesText } from "@/components/ui/SparklesText";

const BLUR_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion || !isVisible) {
      video.pause();
    } else {
      void video.play().catch(() => {
        // Autoplay may wait for user gesture on strict browsers
      });
    }
  }, [isVisible, prefersReducedMotion]);

  const blurIn = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, filter: "blur(12px)", y: 14 },
          animate: { opacity: 1, filter: "blur(0px)", y: 0 },
          transition: { duration: 0.85, delay, ease: BLUR_EASE },
        };

  return (
    <section
      ref={sectionRef}
      aria-label="AUREVÉ Editorial Introduction"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-canvas pb-12 pt-32 sm:pb-20 sm:pt-36 lg:items-center lg:pb-20"
    >
      {/* Full-Bleed Luxury Commercial Video Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <video
          ref={videoRef}
          src="/videos/hero-luxury-gift-box.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
        {/* Intentional dark editorial scrim for crisp Champagne typography */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C0B12] via-[#1C0B12]/70 to-[#1C0B12]/45 lg:bg-gradient-to-r lg:from-[#1C0B12]/90 lg:via-[#1C0B12]/65 lg:to-[#1C0B12]/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C0B12] via-transparent to-[#1C0B12]/45" />
      </div>

      <Container size="wide" className="relative z-10 pointer-events-none">
        <div className="max-w-2xl space-y-5 pointer-events-auto sm:space-y-6">
          <motion.div {...blurIn(0.05)}>
            <Eyebrow>AUREVÉ · The Malaysian Gift Atelier</Eyebrow>
          </motion.div>

          <motion.div {...blurIn(0.16)}>
            <DisplayHeading>
              <SparklesText color="#D4AF72" sparklesCount={9}>
                Thoughtful Malaysian gifting,{" "}
                <span className="italic text-gold-300">composed.</span>
              </SparklesText>
            </DisplayHeading>
          </motion.div>

          <motion.div {...blurIn(0.3)}>
            <BodyText size="lead" muted className="max-w-xl">
              Curated ready-made collections, a bespoke Gift Atelier for fragrance, timepieces,
              blooms, and single-origin cacao, and Mira—your personal gifting concierge.
            </BodyText>
          </motion.div>

          <motion.div
            {...blurIn(0.42)}
            className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-3"
          >
            <Link href="#storytelling" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                <span>Explore the Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="#collections" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Ready-Made Collections
              </Button>
            </Link>
          </motion.div>

          <motion.div
            {...blurIn(0.54)}
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-[11px] uppercase tracking-[0.12em] text-pearl sm:gap-x-6 sm:pt-4 sm:text-xs"
          >
            <span>MYR Pricing</span>
            <span aria-hidden="true" className="hidden text-gold-500/50 sm:inline">
              ·
            </span>
            <span>Thoughtfully Composed in Malaysia</span>
            <span aria-hidden="true" className="hidden text-gold-500/50 sm:inline">
              ·
            </span>
            <span>Price-Hidden Gift Unboxing</span>
          </motion.div>
        </div>
      </Container>

      {/* Subtle Scroll Cue */}
      <a
        href="#discover"
        aria-label="Scroll to recipient discovery"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-pearl transition-colors hover:text-gold-500 lg:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-gold-500" aria-hidden="true" />
      </a>
    </section>
  );
}
