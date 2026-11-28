"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Globe,
} from "lucide-react";
import { AppleIcon } from "@/components/ui/BrandIcons";
import { GooglePlayIcon } from "@/components/ui/TechIcons";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { SectionCoverSlide } from "@/components/ui/SectionCoverSlide";
import { siteData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface PrismPhoneCarouselProps {
  images: string[];
  alt?: string;
  accentColor: "amber" | "blue" | "orange";
  activeSlide: number;
  slideIndex: number;
  onImageClick: (index: number) => void;
}

function PrismPhoneCarousel({
  images,
  accentColor,
  activeSlide,
  slideIndex,
  onImageClick,
}: PrismPhoneCarouselProps) {
  // If fewer than 5 images, duplicate array for seamless 3D geometric prism faces
  const displayItems = images.length < 5 ? [...images, ...images] : images;
  const totalFaces = displayItems.length;
  const angleStep = 360 / totalFaces;
  const RATIO = 2778 / 1284; // iPhone 16 aspect ratio

  const [currentAngle, setCurrentAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dims, setDims] = useState({ w: 192, h: 415, r: 199, stageH: 465 });

  const columnRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const dragStartTime = useRef(0);
  const dragStartAngle = useRef(0);
  const currentAngleRef = useRef(0);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const lastMoveX = useRef(0);
  const lastMoveTime = useRef(0);
  const velocityX = useRef(0);
  const isHorizontalGesture = useRef<boolean | null>(null);

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;
      const isSmallMobile = width < 400;
      const isMobile = width < 640;
      const isTablet = width >= 640 && width < 1024;
      const isWideDesktop = width >= 1440;

      // Sized bolder and larger to fill vertical space with zero awkward gaps
      const w = isSmallMobile ? 162 : isMobile ? 172 : isTablet ? 180 : isWideDesktop ? 210 : 192;
      const h = Math.round(w * RATIO);
      const r = Math.round(w / (2 * Math.tan(Math.PI / totalFaces)));
      const stageH = isSmallMobile ? 390 : isMobile ? 415 : isTablet ? 435 : isWideDesktop ? 510 : 465;
      setDims({ w, h, r, stageH });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [totalFaces, RATIO]);

  const spinToAngle = useCallback(
    (targetAngle: number, animate = true) => {
      currentAngleRef.current = targetAngle;
      setCurrentAngle(targetAngle);

      if (columnRef.current) {
        columnRef.current.style.transition = animate
          ? "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)"
          : "none";
        columnRef.current.style.transform = `rotateY(${targetAngle}deg)`;
      }
    },
    [],
  );

  // Auto-rotation (smooth continuous forward cycle)
  useEffect(() => {
    if (images.length <= 1 || activeSlide !== slideIndex || isPaused || isDraggingRef.current) return;

    const timer = setInterval(() => {
      spinToAngle(currentAngleRef.current - angleStep);
    }, 3500);

    return () => clearInterval(timer);
  }, [images.length, activeSlide, slideIndex, isPaused, angleStep, spinToAngle]);

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only respond to left click or touch
    if (e.button !== 0 && e.pointerType === "mouse") return;

    setIsPaused(true);
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    isHorizontalGesture.current = null;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    lastMoveX.current = e.clientX;
    dragStartTime.current = Date.now();
    lastMoveTime.current = Date.now();
    dragStartAngle.current = currentAngleRef.current;
    velocityX.current = 0;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = moveEvent.clientX - dragStartX.current;
      const dy = moveEvent.clientY - dragStartY.current;

      // Disambiguate gesture on the first 8px
      if (isHorizontalGesture.current === null) {
        if (Math.hypot(dx, dy) > 8) {
          if (Math.abs(dx) >= Math.abs(dy)) {
            isHorizontalGesture.current = true;
            hasMovedRef.current = true;
          } else {
            // Vertical page scroll detected -> release control
            isHorizontalGesture.current = false;
            isDraggingRef.current = false;
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("pointercancel", onPointerUp);
            if (columnRef.current) {
              columnRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
            }
            return;
          }
        } else {
          return;
        }
      }

      if (!isHorizontalGesture.current) return;

      if (moveEvent.cancelable) moveEvent.preventDefault();

      const now = Date.now();
      const dt = Math.max(now - lastMoveTime.current, 1);
      velocityX.current = (moveEvent.clientX - lastMoveX.current) / dt;
      lastMoveX.current = moveEvent.clientX;
      lastMoveTime.current = now;

      // Smooth, responsive rotation factor (native 120Hz feel)
      const sensitivity = moveEvent.pointerType === "touch" ? 0.44 : 0.36;
      const angle = dragStartAngle.current + dx * sensitivity;
      currentAngleRef.current = angle;

      if (columnRef.current) {
        columnRef.current.style.transition = "none";
        columnRef.current.style.transform = `rotateY(${angle}deg)`;
      }
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      isDraggingRef.current = false;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      setIsPaused(false);

      const dx = upEvent.clientX - dragStartX.current;
      const dist = Math.hypot(dx, upEvent.clientY - dragStartY.current);
      const duration = Date.now() - dragStartTime.current;

      // Clean tap or click (<10px movement in <350ms): let card onClick handle it
      if (dist < 10 && duration < 350) {
        hasMovedRef.current = false;
        if (columnRef.current) {
          columnRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
          columnRef.current.style.transform = `rotateY(${currentAngleRef.current}deg)`;
        }
        return;
      }

      // Re-enable smooth transition
      if (columnRef.current) {
        columnRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
      }

      // Swipe / flick inertia physics (smooth continuous forward/backward rotation)
      const v = velocityX.current;
      let targetAngle: number;

      if (v < -0.25 || (dx < -35 && duration < 350)) {
        // Swiped left -> advance forward continuously
        targetAngle = Math.floor((currentAngleRef.current - 5) / angleStep) * angleStep;
      } else if (v > 0.25 || (dx > 35 && duration < 350)) {
        // Swiped right -> advance backward continuously
        targetAngle = Math.ceil((currentAngleRef.current + 5) / angleStep) * angleStep;
      } else {
        // Snap to closest face
        targetAngle = Math.round(currentAngleRef.current / angleStep) * angleStep;
      }

      spinToAngle(targetAngle);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full flex flex-col items-center justify-center relative select-none py-1 mt-4 sm:mt-6 lg:mt-0"
    >
      {/* 3D Prism Stage */}
      <div
        className="relative w-full flex items-center justify-center touch-pan-y"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "50% 50%",
          height: `${dims.stageH}px`,
        }}
        onPointerDown={handlePointerDown}
      >
        {/* Ambient Floor Glow */}
        <div
          className={cn(
            "absolute bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-16 rounded-full blur-2xl pointer-events-none opacity-40",
            accentColor === "amber" && "bg-amber-500",
            accentColor === "blue" && "bg-blue-500",
            accentColor === "orange" && "bg-orange-500",
          )}
        />

        {/* 3D Column */}
        <div
          ref={columnRef}
          className="relative flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${currentAngle}deg)`,
            transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
            width: 0,
            height: 0,
          }}
        >
          {displayItems.map((src, i) => {
            const faceAngle = i * angleStep;
            const originalIndex = i % images.length;

            let rel = (faceAngle + currentAngle) % 360;
            if (rel > 180) rel -= 360;
            if (rel < -180) rel += 360;
            const diff = Math.abs(rel);
            const isCenter = diff < 15;
            const isSide = diff >= 15 && diff < 85;

            return (
              <div
                key={`${i}-${src}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (hasMovedRef.current) return;
                  if (isCenter) {
                    onImageClick(originalIndex);
                  } else {
                    const targetBase = -i * angleStep;
                    let diff = (targetBase - currentAngleRef.current) % 360;
                    if (diff > 180) diff -= 360;
                    if (diff < -180) diff += 360;
                    spinToAngle(currentAngleRef.current + diff);
                  }
                }}
                className={cn(
                  "absolute top-1/2 left-1/2 cursor-pointer overflow-hidden rounded-[1.4rem] sm:rounded-[1.75rem] bg-[#0b0b0b] transition-all duration-300",
                  isCenter && "z-30 cursor-zoom-in",
                  isSide && "z-20",
                  !isCenter && !isSide && "z-10",
                  isCenter &&
                    accentColor === "amber" &&
                    "border-2 border-amber-400/90 shadow-[0_20px_45px_-8px_rgba(245,158,11,0.4),0_0_25px_rgba(245,158,11,0.2)]",
                  isCenter &&
                    accentColor === "blue" &&
                    "border-2 border-blue-400/90 shadow-[0_20px_45px_-8px_rgba(59,130,246,0.4),0_0_25px_rgba(59,130,246,0.2)]",
                  isCenter &&
                    accentColor === "orange" &&
                    "border-2 border-orange-400/90 shadow-[0_20px_45px_-8px_rgba(249,115,22,0.4),0_0_25px_rgba(249,115,22,0.2)]",
                  !isCenter && "border border-white/15 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]",
                )}
                style={{
                  width: `${dims.w}px`,
                  height: `${dims.h}px`,
                  marginTop: `-${dims.h / 2}px`,
                  marginLeft: `-${dims.w / 2}px`,
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${faceAngle}deg) translateZ(${dims.r}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <div
                  className="relative w-full h-full overflow-hidden rounded-[inherit]"
                  style={{
                    transform: "translateZ(0)",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px"
                    className="object-cover select-none pointer-events-none"
                    priority={i < 4}
                    unoptimized
                    quality={100}
                    style={{
                      imageRendering: "-webkit-optimize-contrast",
                      transform: "translateZ(0)",
                      backfaceVisibility: "hidden",
                    }}
                  />

                  {/* Side facet shading */}
                  {!isCenter && (
                    <div
                      className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-300"
                      style={{ opacity: Math.min(0.45, (diff / 90) * 0.48) }}
                    />
                  )}

                  {/* Active card glare & card number badge */}
                  {isCenter && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.05] to-white/20 pointer-events-none" />
                      <div
                        className={cn(
                          "absolute top-2 right-2 z-20 flex items-center rounded-full bg-black/90 backdrop-blur-md px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold tracking-wider border pointer-events-none shadow-md",
                          accentColor === "amber" && "text-amber-300 border-amber-500/40 shadow-amber-950/40",
                          accentColor === "blue" && "text-blue-300 border-blue-500/40 shadow-blue-950/40",
                          accentColor === "orange" && "text-orange-300 border-orange-500/40 shadow-orange-950/40",
                        )}
                      >
                        <span>
                          {String(originalIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                        </span>
                      </div>
                    </>
                  )}

                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[inherit] pointer-events-none" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = 4;
  const { t, dir } = useLanguage();
  const isRtl = dir === "rtl";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    isRtl
      ? [`-${(totalSlides - 1) * 100}vw`, "0vw"]
      : ["0vw", `-${(totalSlides - 1) * 100}vw`],
  );

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      const step = 1 / totalSlides;
      const index = Math.min(
        totalSlides,
        Math.max(1, Math.floor(latest / step) + 1),
      );
      setActiveSlide(index);
    });
  }, [smoothProgress, totalSlides]);

  const scrollToSlide = useCallback(
    (index: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const totalScrollable =
        containerRef.current.offsetHeight - window.innerHeight;
      const targetScroll =
        containerTop + ((index - 1) / (totalSlides - 1)) * totalScrollable;

      if (
        typeof window !== "undefined" &&
        (
          window as unknown as {
            __lenis?: { scrollTo: (y: number, opts?: object) => void };
          }
        ).__lenis
      ) {
        (
          window as unknown as {
            __lenis: { scrollTo: (y: number, opts?: object) => void };
          }
        ).__lenis.scrollTo(targetScroll, { duration: 1.2 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    },
    [totalSlides],
  );

  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      if ((isRtl ? deltaX > 0 : deltaX < 0) && activeSlide < totalSlides) {
        scrollToSlide(activeSlide + 1);
      } else if ((isRtl ? deltaX < 0 : deltaX > 0) && activeSlide > 1) {
        scrollToSlide(activeSlide - 1);
      }
    }
    touchStartX.current = null;
  };

  const crownBarber = siteData.projects[0];
  const bahdinanCars = siteData.projects[1];
  const timeCafe = siteData.projects[2];

  const crownBarberScreens = [
    "/images/crown-barber/mockup-1.png",
    "/images/crown-barber/mockup-2.png",
    "/images/crown-barber/mockup-3.png",
    "/images/crown-barber/mockup-4.png",
    "/images/crown-barber/mockup-5.png",
    "/images/crown-barber/mockup-6.png",
    "/images/crown-barber/mockup-7.png",
  ];

  const bahdinanCarsScreens = [
    "/images/bahdinan-cars/2_iPhone_Large_1290x2796/1_Home.jpg",
    "/images/bahdinan-cars/2_iPhone_Large_1290x2796/2_Specifications.jpg",
    "/images/bahdinan-cars/2_iPhone_Large_1290x2796/3_Showrooms.jpg",
    "/images/bahdinan-cars/2_iPhone_Large_1290x2796/4_Search.jpg",
  ];

  const timeCafeScreens = [
    "/images/time-cafe/phone/menu-iPhone_17_Pro_Max@3x.png",
    "/images/time-cafe/phone/menu-iPhone_17_Pro_Max-2@3x.png",
    "/images/time-cafe/phone/admin-dashboard-iPhone_17_Pro_Max@3x.png",
  ];

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    title: string;
    subtitle: string;
    images: string[];
    initialIndex: number;
    accentColor: "amber" | "blue" | "orange";
  }>({
    isOpen: false,
    title: "",
    subtitle: "",
    images: [],
    initialIndex: 0,
    accentColor: "amber",
  });

  const openLightbox = (
    title: string,
    subtitle: string,
    images: string[],
    initialIndex: number = 0,
    accentColor: "amber" | "blue" | "orange" = "amber",
  ) => {
    setLightboxState({
      isOpen: true,
      title,
      subtitle,
      images,
      initialIndex,
      accentColor,
    });
  };

  return (
    <section id="projects" className="relative bg-[#050505] text-textPrimary">
      {/* ── Horizontal Pin-Scroll Track (Title Slide + 3 Real Platforms) ───── */}
      <div ref={containerRef} className="relative h-[400vh] lg:h-[420vh]">
        <div
          dir="ltr"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-[#050505]"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                activeSlide === 1
                  ? "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.2) 0%, transparent 60%)"
                  : activeSlide === 2
                  ? "radial-gradient(circle at 70% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)"
                  : activeSlide === 3
                  ? "radial-gradient(circle at 70% 50%, rgba(59,130,246,0.25) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(217,119,6,0.25) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          {/* Sliding Track */}
          <motion.div
            dir="ltr"
            style={{ x }}
            className={cn(
              "flex h-full w-[400vw] flex-shrink-0",
              isRtl && "flex-row-reverse",
            )}
          >
            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 01: EDITORIAL SECTION COVER
               ═══════════════════════════════════════════════════════════════ */}
            <SectionCoverSlide
              dir={dir}
              lead={t.projects.coverLead}
              accent={t.projects.coverAccent}
              desc={t.projects.coverDesc}
              tags={t.projects.coverTags}
              accentTheme="blue"
              accentTextClass="text-blue-500"
              bgAlt="Developer Workspace"
            />

            {/* ═══════════════════════════════════════════════════════════════
                PROJECT 01: CROWN BARBER STUDIO (GOLD / AMBER)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#120a02] via-[#080501] to-[#040200]">
              {/* Desktop Luxury Project Number (Clear & Vibrant) */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-amber-400/80 via-amber-400/50 to-amber-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(251,191,36,0.35)]"
                aria-hidden="true"
              >
                01
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-16 pb-8 sm:pb-10 lg:pb-0 flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-3 sm:gap-4 lg:gap-12 xl:gap-16 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      Crown{" "}
                      <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                        Barber
                      </span>
                    </h2>
                    {/* Mobile Project Number (Same line as title, vibrant & clear) */}
                    <span
                      className="lg:hidden font-mono font-black text-3xl sm:text-4xl text-amber-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                      aria-hidden="true"
                    >
                      01
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-6 text-sm sm:text-base font-medium text-amber-200/80">
                    {t.projects.crown.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.projects.crown.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-amber-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]">
                          ✦
                        </span>
                        <span className="leading-snug">
                          <strong className="text-white font-semibold">{b.title}</strong> {b.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {crownBarber?.links?.appStore && (
                      <a
                        href={crownBarber.links.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Apple App Store (Live)"
                        aria-label="Apple App Store"
                        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-amber-400 text-black transition-all duration-200 hover:bg-amber-300 hover:scale-105 shadow-lg shadow-amber-500/25 active:scale-95"
                      >
                        <AppleIcon className="h-5 w-5 text-black" />
                      </a>
                    )}

                    <a
                      href={crownBarber?.links?.playStore || crownBarber?.links?.website || "https://www.crownbarber.app/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Play Store"
                      aria-label="Google Play Store"
                      className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 hover:border-amber-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <GooglePlayIcon className="h-5 w-5" />
                    </a>

                    {crownBarber?.links?.website && (
                      <a
                        href={crownBarber.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Web Platform"
                        aria-label="Live Web Platform"
                        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 hover:border-amber-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                      >
                        <Globe className="h-5 w-5 text-amber-300" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: 3D Prism Phone Carousel */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0">
                  <PrismPhoneCarousel
                    images={crownBarberScreens}
                    alt="Crown Barber App Store Screen"
                    accentColor="amber"
                    activeSlide={activeSlide}
                    slideIndex={2}
                    onImageClick={(idx) =>
                      openLightbox(
                        "Crown Barber",
                        crownBarber?.subtitle || "Mobile Barber Booking & Operations Platform",
                        crownBarberScreens,
                        idx,
                        "amber",
                      )
                    }
                  />
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                PROJECT 02: BAHDINAN CARS (ELECTRIC BLUE / COBALT)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#030d1c] via-[#020710] to-[#010408]">
              {/* Desktop Luxury Project Number (Clear & Vibrant) */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-blue-400/80 via-blue-400/50 to-blue-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(96,165,250,0.35)]"
                aria-hidden="true"
              >
                02
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-16 pb-8 sm:pb-10 lg:pb-0 flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-3 sm:gap-4 lg:gap-12 xl:gap-16 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      Bahdinan{" "}
                      <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                        Cars
                      </span>
                    </h2>
                    {/* Mobile Project Number (Same line as title, vibrant & clear) */}
                    <span
                      className="lg:hidden font-mono font-black text-3xl sm:text-4xl text-blue-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(96,165,250,0.6)]"
                      aria-hidden="true"
                    >
                      02
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-6 text-sm sm:text-base font-medium text-blue-200/80">
                    {t.projects.bahdinan.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.projects.bahdinan.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-blue-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(59,130,246,0.7)]">
                          ✦
                        </span>
                        <span className="leading-snug">
                          <strong className="text-white font-semibold">{b.title}</strong> {b.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {bahdinanCars?.links?.appStore && bahdinanCars.links.appStore !== "#" && (
                      <a
                        href={bahdinanCars.links.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Apple App Store (Live)"
                        aria-label="Apple App Store"
                        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-blue-500 text-white transition-all duration-200 hover:bg-blue-400 hover:scale-105 shadow-lg shadow-blue-500/25 active:scale-95"
                      >
                        <AppleIcon className="h-5 w-5 text-white" />
                      </a>
                    )}

                    {bahdinanCars?.links?.website && (
                      <a
                        href={bahdinanCars.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Explore Web App (Live)"
                        aria-label="Explore Web App"
                        className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-200 hover:bg-blue-500/20 hover:border-blue-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                      >
                        <Globe className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: 3D Prism Phone Carousel */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0">
                  <PrismPhoneCarousel
                    images={bahdinanCarsScreens}
                    alt="Bahdinan Cars iOS App Screen"
                    accentColor="blue"
                    activeSlide={activeSlide}
                    slideIndex={3}
                    onImageClick={(idx) =>
                      openLightbox(
                        "Bahdinan Cars",
                        bahdinanCars?.subtitle || "Enterprise Automotive Marketplace",
                        bahdinanCarsScreens,
                        idx,
                        "blue",
                      )
                    }
                  />
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                PROJECT 03: TIME CAFE ZAXO (WARM BRONZE / ORANGE)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#170e04] via-[#0b0601] to-[#050300]">
              {/* Desktop Luxury Project Number (Clear & Vibrant) */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-orange-400/80 via-orange-400/50 to-orange-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(251,146,60,0.35)]"
                aria-hidden="true"
              >
                03
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-16 pb-8 sm:pb-10 lg:pb-0 flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-3 sm:gap-4 lg:gap-12 xl:gap-16 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      Time Cafe{" "}
                      <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                        Zaxo
                      </span>
                    </h2>
                    {/* Mobile Project Number (Same line as title, vibrant & clear) */}
                    <span
                      className="lg:hidden font-mono font-black text-3xl sm:text-4xl text-orange-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(251,146,60,0.6)]"
                      aria-hidden="true"
                    >
                      03
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-6 text-sm sm:text-base font-medium text-orange-200/80">
                    {t.projects.timeCafe.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.projects.timeCafe.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-orange-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(249,115,22,0.7)]">
                          ✦
                        </span>
                        <span className="leading-snug">
                          <strong className="text-white font-semibold">{b.title}</strong> {b.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href="https://timecafezaxo.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Live Menu"
                      aria-label="View Live Menu"
                      className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-orange-500 text-black transition-all duration-200 hover:bg-orange-400 hover:scale-105 shadow-lg shadow-orange-500/25 active:scale-95"
                    >
                      <Globe className="h-5 w-5 text-black" />
                    </a>
                  </div>
                </div>

                {/* Right: 3D Prism Phone Carousel */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0">
                  <PrismPhoneCarousel
                    images={timeCafeScreens}
                    alt="Time Cafe Digital Menu Interface"
                    accentColor="orange"
                    activeSlide={activeSlide}
                    slideIndex={4}
                    onImageClick={(idx) =>
                      openLightbox(
                        "Time Cafe Zaxo",
                        timeCafe?.subtitle || "Digital QR Menu & Real-Time Tablet Order Administration System",
                        timeCafeScreens,
                        idx,
                        "orange",
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Luxury Floating Pin Controller Pill (Projects: 01 to 04) ─── */}
          <div dir={dir} className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl z-30 pointer-events-auto">
            <span dir="ltr" className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5">
              <span
                className={cn(
                  "transition-colors duration-300",
                  activeSlide === 1 && "text-blue-400",
                  activeSlide === 2 && "text-amber-400",
                  activeSlide === 3 && "text-blue-400",
                  activeSlide === 4 && "text-orange-400",
                )}
              >
                0{activeSlide}
              </span>
              <span className="text-neutral-500">/</span>
              <span className="text-neutral-400">0{totalSlides}</span>
            </span>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  onClick={() => scrollToSlide(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    activeSlide === i
                      ? cn(
                          "w-6 shadow-md",
                          i === 1 && "bg-blue-400 shadow-blue-400/50",
                          i === 2 && "bg-amber-400 shadow-amber-400/50",
                          i === 3 && "bg-blue-400 shadow-blue-400/50",
                          i === 4 && "bg-orange-400 shadow-orange-400/50",
                        )
                      : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={
                    i === 1
                      ? "Jump to Projects Overview"
                      : `Jump to Project 0${i - 1}`
                  }
                />
              ))}
            </div>

            <div className="w-20 sm:w-36 h-1 bg-white/10 rounded-full overflow-hidden hidden xs:block">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: isRtl ? "right" : "left" }}
                className="h-full bg-gradient-to-r from-blue-500 via-amber-400 via-blue-500 to-orange-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Luxury Fullscreen Lightbox Modal ─────────────────────────────── */}
      <ImageLightbox
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
        src={lightboxState.images[lightboxState.initialIndex] || ""}
        alt={lightboxState.title}
        title={lightboxState.title}
        subtitle={lightboxState.subtitle}
        images={lightboxState.images}
        initialIndex={lightboxState.initialIndex}
        layout="prism"
        accentColor={lightboxState.accentColor}
      />
    </section>
  );
}
