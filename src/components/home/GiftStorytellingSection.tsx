"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eyebrow, Heading, BodyText } from "@/components/ui";
import { STORYTELLING_CHAPTERS } from "@/data/homepage";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_SCROLL_TARGETS = [0.01, 0.25, 0.5, 0.75, 0.99] as const;
const TOTAL_FRAMES = 60;

function getChapterIndexForProgress(progress: number): number {
  if (progress < 0.2) return 0;
  if (progress < 0.44) return 1;
  if (progress < 0.68) return 2;
  if (progress < 0.9) return 3;
  return 4;
}

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(2, "0");
  return `/images/story-frames/frame-${num}.webp`;
}

function drawCoverFrame(canvas: HTMLCanvasElement, img: HTMLImageElement): boolean {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0 || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
    return false;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(rect.width * dpr);
  const targetH = Math.round(rect.height * dpr);

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const scale = Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const dx = (targetW - drawW) * 0.5;
  const dy = (targetH - drawH) * 0.5;

  ctx.clearRect(0, 0, targetW, targetH);
  ctx.drawImage(img, dx, dy, drawW, drawH);
  return true;
}

function findNearestLoadedFrame(
  frames: (HTMLImageElement | null)[],
  targetIdx: number
): { img: HTMLImageElement; index: number } | null {
  const exact = frames[targetIdx];
  if (exact && exact.complete && exact.naturalWidth > 0) {
    return { img: exact, index: targetIdx };
  }

  for (let offset = 1; offset < frames.length; offset += 1) {
    const down = targetIdx - offset;
    if (down >= 0) {
      const candidate = frames[down];
      if (candidate && candidate.complete && candidate.naturalWidth > 0) {
        return { img: candidate, index: down };
      }
    }
    const up = targetIdx + offset;
    if (up < frames.length) {
      const candidate = frames[up];
      if (candidate && candidate.complete && candidate.naturalWidth > 0) {
        return { img: candidate, index: up };
      }
    }
  }

  return null;
}

export function GiftStorytellingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const currentTimeRef = useRef(0);
  const drawnFrameRef = useRef(-1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [useFrameSequence, setUseFrameSequence] = useState(false);
  const [isPlatformReady, setIsPlatformReady] = useState(false);

  useEffect(() => {
    const hasMatchMedia = typeof window.matchMedia === "function";
    const motionQuery = hasMatchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    setReducedMotion(motionQuery?.matches ?? false);

    const checkPlatform = () => {
      const isIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isMobile = hasMatchMedia ? window.matchMedia("(max-width: 1023px)").matches : false;
      setUseFrameSequence(isIOS || isMobile);
      setIsPlatformReady(true);
    };

    checkPlatform();

    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    if (motionQuery) {
      if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", handleMotionChange);
      } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(handleMotionChange);
      }
    }
    window.addEventListener("resize", checkPlatform);

    return () => {
      if (motionQuery) {
        if (typeof motionQuery.removeEventListener === "function") {
          motionQuery.removeEventListener("change", handleMotionChange);
        } else if (typeof motionQuery.removeListener === "function") {
          motionQuery.removeListener(handleMotionChange);
        }
      }
      window.removeEventListener("resize", checkPlatform);
    };
  }, []);

  useEffect(() => {
    if (!isPlatformReady || reducedMotion || !pinContainerRef.current) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    let rafId = 0;
    let isCancelled = false;
    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);

    const paintCanvasFrame = (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const desiredIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentProgressRef.current * (TOTAL_FRAMES - 1)))
      );
      if (!force && drawnFrameRef.current === desiredIdx) return;

      const resolved = findNearestLoadedFrame(frames, desiredIdx);
      if (resolved && (force || drawnFrameRef.current !== resolved.index)) {
        if (drawCoverFrame(canvas, resolved.img)) {
          drawnFrameRef.current = resolved.index;
        }
      }
    };

    if (useFrameSequence) {
      drawnFrameRef.current = -1;

      const loadFrame = (idx: number) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFrameUrl(idx);
        img.onload = () => {
          if (isCancelled) return;
          if (idx === 0 || drawnFrameRef.current === -1) {
            paintCanvasFrame(true);
          }
        };
        frames[idx] = img;
      };

      // Load frame 01 immediately, then stream remaining frames in background
      loadFrame(0);
      for (let i = 1; i < TOTAL_FRAMES; i += 1) {
        loadFrame(i);
      }

      const handleResize = () => paintCanvasFrame(true);
      window.addEventListener("resize", handleResize);

      const syncCanvas = () => {
        currentProgressRef.current +=
          (targetProgressRef.current - currentProgressRef.current) * 0.28;
        paintCanvasFrame(false);
        rafId = window.requestAnimationFrame(syncCanvas);
      };
      rafId = window.requestAnimationFrame(syncCanvas);

      const mm = gsap.matchMedia();
      try {
        mm.add(
          {
            isDesktop: "(min-width: 1024px)",
            isMobile: "(max-width: 1023px)",
          },
          (context) => {
            const isDesktop = context.conditions?.isDesktop ?? false;

            const st = ScrollTrigger.create({
              trigger: pinContainerRef.current,
              start: "top top",
              end: isDesktop ? "+=360%" : "+=220%",
              pin: true,
              scrub: isDesktop ? 0.35 : 0.45,
              anticipatePin: 1,
              fastScrollEnd: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = Math.max(0, Math.min(1, self.progress));
                targetProgressRef.current = p;

                const chapterIdx = getChapterIndexForProgress(p);
                setActiveIndex((prev) => (prev !== chapterIdx ? chapterIdx : prev));
              },
            });

            triggerRef.current = st;
            return () => {
              try {
                st.kill();
              } catch {
                // Ignore cleanup errors if DOM already unmounted
              }
              triggerRef.current = null;
            };
          }
        );
      } catch {
        // Fallback gracefully if ScrollTrigger cannot initialize
      }

      return () => {
        isCancelled = true;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", handleResize);
        try {
          mm.revert();
        } catch {
          // Ignore GSAP pin-spacer cleanup mismatch on rapid unmount
        }
      };
    }

    // Desktop non-iOS: full 1080p scroll-scrubbed <video>
    const video = videoRef.current;
    let videoUnlocked = false;

    const unlockVideoForSafari = () => {
      if (!video || videoUnlocked) return;
      videoUnlocked = true;
      void video
        .play()
        .then(() => {
          video.pause();
        })
        .catch(() => {
          // Ignore if gesture unlock is not needed
        });
    };

    const syncVideoFrame = () => {
      if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        const safeDuration = Math.max(video.duration - 0.04, 0);
        const targetTime = targetProgressRef.current * safeDuration;
        const nextTime = currentTimeRef.current + (targetTime - currentTimeRef.current) * 0.25;

        if (Math.abs(targetTime - currentTimeRef.current) > 0.004) {
          currentTimeRef.current = nextTime;
          if (!video.seeking && Math.abs(video.currentTime - nextTime) > 0.012) {
            video.currentTime = nextTime;
          }
        }
      }

      rafId = window.requestAnimationFrame(syncVideoFrame);
    };

    const handleLoadedMetadata = () => {
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      video.pause();
      const safeDuration = Math.max(video.duration - 0.04, 0);
      const initialTime = targetProgressRef.current * safeDuration;
      currentTimeRef.current = initialTime;
      video.currentTime = initialTime;
    };

    if (video) {
      video.pause();
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      if (video.readyState >= 1) {
        handleLoadedMetadata();
      }
      window.addEventListener("pointerdown", unlockVideoForSafari, { once: true, passive: true });
    }

    rafId = window.requestAnimationFrame(syncVideoFrame);

    const mm = gsap.matchMedia();
    try {
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
        },
        (context) => {
          const isDesktop = context.conditions?.isDesktop ?? true;

          const st = ScrollTrigger.create({
            trigger: pinContainerRef.current,
            start: "top top",
            end: isDesktop ? "+=360%" : "+=220%",
            pin: true,
            scrub: isDesktop ? 0.35 : 0.45,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.max(0, Math.min(1, self.progress));
              targetProgressRef.current = p;

              const chapterIdx = getChapterIndexForProgress(p);
              setActiveIndex((prev) => (prev !== chapterIdx ? chapterIdx : prev));
            },
          });

          triggerRef.current = st;

          return () => {
            try {
              st.kill();
            } catch {
              // Ignore cleanup errors if DOM already unmounted
            }
            triggerRef.current = null;
          };
        }
      );
    } catch {
      // Fallback gracefully if ScrollTrigger cannot initialize
    }

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", unlockVideoForSafari);
      if (video) {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      }
      try {
        mm.revert();
      } catch {
        // Ignore GSAP pin-spacer cleanup mismatch on rapid unmount
      }
    };
  }, [isPlatformReady, reducedMotion, useFrameSequence]);

  const jumpToChapter = (index: number) => {
    setActiveIndex(index);
    const targetProgress = CHAPTER_SCROLL_TARGETS[index] ?? 0;
    targetProgressRef.current = targetProgress;

    const st = triggerRef.current;
    if (st) {
      const targetScrollY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  if (reducedMotion) {
    return (
      <section
        id="storytelling"
        ref={sectionRef}
        className="border-t border-[#42121F] bg-[#1C0B12] py-20 lg:py-28"
      >
        <Container>
          <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow className="mb-4">The Composed Gift · Atelier</Eyebrow>
              <Heading as="h2" className="mb-4">
                Every detail, thoughtfully chosen.
              </Heading>
              <BodyText className="mb-6 max-w-xl text-[#EFE1CE]/80">
                From the first mist of fragrance to the final satin ribbon, your Aurévé box comes together in calm, deliberate harmony.
              </BodyText>
              <Link
                href="/builder"
                className="inline-flex h-11 items-center justify-center gap-2 bg-gold-500 px-6 text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-canvas transition-all hover:-translate-y-px hover:bg-gold-300 active:bg-gold-700"
              >
                Create Your Own Gift <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-sm border border-[#42121F] bg-[#210B13] lg:col-span-6">
              <img
                src="/images/story-completed-poster.jpg"
                alt="Completed Aurévé luxury gift box composition"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {STORYTELLING_CHAPTERS.map((ch, idx) => (
              <div key={ch.number} className="border border-[#42121F] bg-[#210B13] p-6">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4AF72]">
                  Chapter {ch.number} · {idx === 4 ? "Completed Gift" : ch.title}
                </p>
                <h3 className="mb-2 font-serif text-xl text-[#EFE1CE]">{ch.title}</h3>
                <p className="text-sm leading-relaxed text-[#EFE1CE]/70">{ch.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  const activeChapter = STORYTELLING_CHAPTERS[activeIndex] ?? STORYTELLING_CHAPTERS[0];
  const isFinal = activeIndex === STORYTELLING_CHAPTERS.length - 1;

  return (
    <section
      id="storytelling"
      ref={sectionRef}
      className="relative border-t border-[#42121F] bg-[#1C0B12]"
    >
      <div>
        <div
          ref={pinContainerRef}
          className="relative flex h-[100svh] min-h-[100svh] w-full flex-col overflow-hidden bg-[#1C0B12] pt-[88px] lg:block lg:h-screen lg:min-h-screen lg:pt-0"
        >
        {/* Seamless Scroll-Scrubbed Stage (WebP Canvas on iOS/Mobile, 1080p Video on Desktop) */}
        <div className="relative h-[38svh] w-full shrink-0 overflow-hidden bg-[#1C0B12] sm:h-[44svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]">
          {useFrameSequence ? (
            <canvas
              ref={canvasRef}
              aria-label="Scroll-driven cinematic gift box assembly"
              className="h-full w-full"
            />
          ) : (
            <video
              ref={videoRef}
              src="/videos/story-gift-assembly.mp4"
              poster="/images/story-completed-poster.jpg"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Scroll-driven cinematic gift box assembly"
              className="h-full w-full object-cover object-center"
            />
          )}

          {/* Seamless #1C0B12 edge blending so the visual merges organically into the burgundy canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#1C0B12_0%,rgba(28,11,18,0.82)_18%,rgba(28,11,18,0.22)_42%,transparent_68%,rgba(28,11,18,0.55)_100%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1C0B12] via-[#1C0B12]/50 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1C0B12] via-[#1C0B12]/70 to-transparent"
          />
        </div>

        {/* Left-Aligned Editorial Chapter Overlay */}
        <div className="relative z-10 flex flex-1 flex-col justify-between py-5 sm:py-6 lg:h-full lg:py-16">
          <Container className="flex h-full flex-col justify-between gap-4">
            <div className="flex flex-col gap-3 sm:gap-4 lg:my-auto lg:max-w-[460px]">
              <div className="flex items-center gap-3">
                <Eyebrow>The Composed Gift · Atelier</Eyebrow>
                <span className="h-[1px] w-8 bg-[#D4AF72]/40" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#D4AF72]">
                  {activeChapter.number} / 05
                </span>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <Heading as="h2" className="text-[1.75rem] leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                  {activeChapter.title}
                </Heading>

                <BodyText className="text-sm leading-relaxed text-[#EFE1CE]/85 sm:text-base lg:text-lg">
                  {activeChapter.description}
                </BodyText>
              </div>

              {isFinal && (
                <div className="pt-1 sm:pt-2">
                  <Link
                    href="/builder"
                    className="pointer-events-auto inline-flex h-[48px] w-full items-center justify-center gap-2 bg-gold-500 px-8 text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-canvas transition-all hover:-translate-y-px hover:bg-gold-300 active:bg-gold-700 sm:h-[52px] sm:w-auto"
                  >
                    Create Your Own Gift <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              )}
            </div>

            {/* Interactive 5-Chapter Timeline Navigation */}
            <nav
              aria-label="Gift storytelling chapters"
              className="no-scrollbar mt-2 flex flex-nowrap items-center gap-x-5 gap-y-2 overflow-x-auto border-t border-[#42121F]/80 pt-3 pb-1 lg:mt-0 lg:max-w-[540px] lg:flex-wrap lg:overflow-visible lg:pt-4"
            >
              {STORYTELLING_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.number}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex shrink-0 items-center gap-2 whitespace-nowrap py-1.5 text-left text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF72] ${
                      isActive
                        ? "font-semibold text-[#D4AF72]"
                        : "text-[#EFE1CE]/45 hover:text-[#EFE1CE]/85"
                    }`}
                  >
                    <span
                      className={`h-[2px] transition-all duration-300 ${
                        isActive ? "w-5 bg-[#D4AF72]" : "w-2 bg-[#EFE1CE]/30 group-hover:bg-[#EFE1CE]/60"
                      }`}
                    />
                    <span>
                      {ch.number} {idx === 4 ? "Completed Gift" : ch.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </Container>
        </div>
      </div>
      </div>
    </section>
  );
}
