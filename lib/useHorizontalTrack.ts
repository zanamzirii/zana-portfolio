"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";

interface UseHorizontalTrackOptions {
  totalSlides: number;
  isRtl: boolean;
  stepMode?: "round" | "floor";
}

/**
 * Responsive track hook: vertical stack on mobile/tablet (< 1024px),
 * GPU-accelerated horizontal pin-scroll on desktop (>= 1024px).
 */
export function useHorizontalTrack({
  totalSlides,
  isRtl,
  stepMode = "round",
}: UseHorizontalTrackOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 175,
    damping: 28,
    mass: 0.65,
    restDelta: 0.001,
  });

  const maxOffset = (totalSlides - 1) * 100;
  const x: MotionValue<string> = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop
      ? isRtl
        ? [`-${maxOffset}vw`, "0vw"]
        : ["0vw", `-${maxOffset}vw`]
      : ["0px", "0px"],
  );

  useEffect(() => {
    if (!isDesktop) return;
    return smoothProgress.on("change", (latest) => {
      const next =
        stepMode === "floor"
          ? Math.min(totalSlides, Math.max(1, Math.floor(latest / (1 / totalSlides)) + 1))
          : Math.min(Math.max(Math.round(latest * (totalSlides - 1)) + 1, 1), totalSlides);
      setActiveSlide((prev) => (prev === next ? prev : next));
    });
  }, [smoothProgress, totalSlides, stepMode, isDesktop]);

  const scrollToSlide = useCallback(
    (index: number) => {
      if (!containerRef.current || !isDesktop) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const targetScroll =
        containerTop + ((index - 1) / (totalSlides - 1)) * totalScrollable;

      const win = window as unknown as {
        __lenis?: { scrollTo: (y: number, opts?: object) => void };
      };
      if (win.__lenis) {
        win.__lenis.scrollTo(targetScroll, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    },
    [totalSlides, isDesktop],
  );

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (!isDesktop) return;
      const touch = e.touches[0];
      touchStart.current = { x: touch.clientX, y: touch.clientY };
    },
    [isDesktop],
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!isDesktop || !touchStart.current) return;
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStart.current.x;
      const deltaY = touch.clientY - touchStart.current.y;
      touchStart.current = null;

      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
        const goNext = isRtl ? deltaX > 0 : deltaX < 0;
        if (goNext && activeSlide < totalSlides) {
          scrollToSlide(activeSlide + 1);
        } else if (!goNext && activeSlide > 1) {
          scrollToSlide(activeSlide - 1);
        }
      }
    },
    [isDesktop, isRtl, activeSlide, totalSlides, scrollToSlide],
  );

  return {
    containerRef,
    activeSlide,
    smoothProgress,
    x,
    scrollToSlide,
    handleTouchStart,
    handleTouchEnd,
  };
}
