"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  images?: string[];
  initialIndex?: number;
  layout?: "prism" | "flat";
  accentColor?: "amber" | "blue" | "orange";
}

export function ImageLightbox({
  isOpen,
  onClose,
  src,
  title,
  subtitle,
  images,
  initialIndex = 0,
  layout = "flat",
  accentColor = "amber",
}: ImageLightboxProps) {
  const gallery = useMemo(
    () => (images && images.length > 0 ? images : [src]),
    [images, src],
  );
  const isPrismMode = layout === "prism" && gallery.length > 1;

  // ── 3D Prism Geometric Calculations ──────────────────────────────────────
  const displayItems = useMemo(
    () => (gallery.length < 5 ? [...gallery, ...gallery] : gallery),
    [gallery],
  );
  const totalFaces = displayItems.length;
  const angleStep = 360 / totalFaces;
  const RATIO = 2778 / 1284; // iPhone 16 Pro Max aspect ratio

  const [currentAngle, setCurrentAngle] = useState(0);
  const [dims, setDims] = useState({ w: 240, h: 519, r: 249, stageH: 550 });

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

  // Dynamic responsive sizing based on viewport height and width
  // Sized significantly bigger so images and UI are crystal clear
  useEffect(() => {
    if (!isOpen || !isPrismMode) return;

    const updateDimensions = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const isMobile = width < 640;
      const isTablet = width >= 640 && width < 1024;

      // Available vertical space reserving space for top bar (50px) and bottom thumbnails (90px)
      const reservedH = isMobile ? 120 : 140;
      const maxVisualH = Math.max(
        320,
        Math.min(
          height - reservedH,
          isMobile ? 540 : isTablet ? 600 : 680,
        ),
      );

      // Perspective is 1400px; card at +r magnifies by 1400 / (1400 - r) ≈ 1.20
      // Scale unprojected height by ~0.83 so the projected visual height on screen is exactly maxVisualH
      const unprojectedH = Math.round(maxVisualH * 0.83);
      let targetW = Math.round(unprojectedH / RATIO);
      if (isMobile && targetW > width * 0.58) {
        targetW = Math.round(width * 0.56);
      }

      const w = targetW;
      const h = Math.round(w * RATIO);
      const r = Math.round(w / (2 * Math.tan(Math.PI / totalFaces)));
      const stageH = maxVisualH + 20;

      setDims({ w, h, r, stageH });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [isOpen, isPrismMode, totalFaces, RATIO]);

  // Smooth continuous spin by angle (no sudden jumps / no modulo wrapping)
  const spinToAngle = useCallback((targetAngle: number, animate = true) => {
    currentAngleRef.current = targetAngle;
    setCurrentAngle(targetAngle);

    if (columnRef.current) {
      columnRef.current.style.transition = animate
        ? "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)"
        : "none";
      columnRef.current.style.transform = `rotateY(${targetAngle}deg)`;
    }
  }, []);

  // Sync initialIndex when opening modal
  useEffect(() => {
    if (!isOpen) return;

    const startIdx =
      initialIndex >= 0 && initialIndex < gallery.length ? initialIndex : 0;

    if (isPrismMode) {
      const targetAngle = -startIdx * angleStep;
      currentAngleRef.current = targetAngle;
      setCurrentAngle(targetAngle);
      if (columnRef.current) {
        columnRef.current.style.transition = "none";
        columnRef.current.style.transform = `rotateY(${targetAngle}deg)`;
      }
    }
  }, [isOpen, initialIndex, isPrismMode, angleStep, gallery.length]);

  // Next face: exactly 1 step forward (1-2-3-4-1-2-3-4 continuously)
  const nextFace = useCallback(() => {
    if (isPrismMode) {
      const nextAngle = currentAngleRef.current - angleStep;
      spinToAngle(nextAngle);
    }
  }, [isPrismMode, angleStep, spinToAngle]);

  // Prev face: exactly 1 step backward (4-3-2-1-4-3-2-1 continuously)
  const prevFace = useCallback(() => {
    if (isPrismMode) {
      const prevAngle = currentAngleRef.current + angleStep;
      spinToAngle(prevAngle);
    }
  }, [isPrismMode, angleStep, spinToAngle]);

  // Spin directly to a thumbnail screen (shortest path)
  const spinToScreen = useCallback(
    (targetScreenIdx: number) => {
      let minDiff = 9999;
      let bestAngle = currentAngleRef.current;

      displayItems.forEach((_, faceIdx) => {
        if (faceIdx % gallery.length === targetScreenIdx) {
          const targetBase = -faceIdx * angleStep;
          let diff = (targetBase - currentAngleRef.current) % 360;
          if (diff > 180) diff -= 360;
          if (diff < -180) diff += 360;
          if (Math.abs(diff) < minDiff) {
            minDiff = Math.abs(diff);
            bestAngle = currentAngleRef.current + diff;
          }
        }
      });

      spinToAngle(bestAngle);
    },
    [displayItems, gallery.length, angleStep, spinToAngle],
  );

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") nextFace();
      else if (e.key === "ArrowLeft") prevFace();
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, nextFace, prevFace]);

  // ── Drag & Swipe Interaction Physics ─────────────────────────────────────
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;

    isDraggingRef.current = true;
    hasMovedRef.current = false;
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

      if (Math.hypot(dx, dy) > 8) {
        hasMovedRef.current = true;
      }

      if (moveEvent.cancelable) moveEvent.preventDefault();

      const now = Date.now();
      const dt = Math.max(now - lastMoveTime.current, 1);
      velocityX.current = (moveEvent.clientX - lastMoveX.current) / dt;
      lastMoveX.current = moveEvent.clientX;
      lastMoveTime.current = now;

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

      const dx = upEvent.clientX - dragStartX.current;
      const dist = Math.hypot(dx, upEvent.clientY - dragStartY.current);
      const duration = Date.now() - dragStartTime.current;

      // Quick tap without movement
      if (dist < 10 && duration < 350) {
        hasMovedRef.current = false;
        if (columnRef.current) {
          columnRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
          columnRef.current.style.transform = `rotateY(${currentAngleRef.current}deg)`;
        }
        return;
      }

      if (columnRef.current) {
        columnRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
      }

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

  // Determine which original screen is currently facing the center
  const activeOffset = Math.round(-currentAngle / angleStep);
  const activeFaceIndex = ((activeOffset % totalFaces) + totalFaces) % totalFaces;
  const activeScreenIndex = activeFaceIndex % gallery.length;
  const hasMultiple = gallery.length > 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="lightbox-modal fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 p-3 sm:p-5 backdrop-blur-2xl select-none overflow-hidden"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 opacity-20 blur-3xl",
              accentColor === "amber" &&
                "bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.25)_0%,transparent_70%)]",
              accentColor === "blue" &&
                "bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.25)_0%,transparent_70%)]",
              accentColor === "orange" &&
                "bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.25)_0%,transparent_70%)]",
              !accentColor &&
                "bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.25)_0%,transparent_70%)]",
            )}
          />

          {/* ── Top Bar Controls: Only Clean Close Button (No Duplicate Number Pill) ── */}
          <div className="relative w-full max-w-6xl z-50 flex items-center justify-end px-2 pt-1 pointer-events-none">
            <button
              onClick={onClose}
              className="pointer-events-auto flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-black/85 text-neutral-300 hover:text-white hover:bg-black hover:border-white/40 transition-all shadow-xl active:scale-95"
              aria-label="Close fullscreen preview"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>

          {/* ── Floating Chevrons ── */}
          {hasMultiple && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevFace();
                }}
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/20 bg-black/85 text-white hover:bg-black hover:border-white/40 hover:scale-105 active:scale-95 transition-all shadow-2xl backdrop-blur-md"
                aria-label="Previous screen"
              >
                <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextFace();
                }}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/20 bg-black/85 text-white hover:bg-black hover:border-white/40 hover:scale-105 active:scale-95 transition-all shadow-2xl backdrop-blur-md"
                aria-label="Next screen"
              >
                <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8" />
              </button>
            </>
          )}

          {/* ── Center Stage: 3D Prism Mode (Bigger & Cleaner) ── */}
          {isPrismMode ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full flex-1 flex items-center justify-center touch-pan-y"
              style={{
                perspective: "1400px",
                perspectiveOrigin: "50% 50%",
                minHeight: `${dims.stageH}px`,
              }}
              onPointerDown={handlePointerDown}
            >
              {/* Floor Ambient Glow */}
              <div
                className={cn(
                  "absolute bottom-4 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-20 rounded-full blur-3xl pointer-events-none opacity-55",
                  accentColor === "amber" && "bg-amber-500",
                  accentColor === "blue" && "bg-blue-500",
                  accentColor === "orange" && "bg-orange-500",
                  !accentColor && "bg-amber-500",
                )}
              />

              {/* 3D Prism Column */}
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
                {displayItems.map((screenSrc, i) => {
                  const faceAngle = i * angleStep;
                  const originalIndex = i % gallery.length;

                  let rel = (faceAngle + currentAngle) % 360;
                  if (rel > 180) rel -= 360;
                  if (rel < -180) rel += 360;
                  const diff = Math.abs(rel);
                  const isCenter = diff < 15;
                  const isSide = diff >= 15 && diff < 85;

                  return (
                    <div
                      key={`${i}-${screenSrc}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (hasMovedRef.current) return;
                        if (!isCenter) {
                          const targetBase = -i * angleStep;
                          let d = (targetBase - currentAngleRef.current) % 360;
                          if (d > 180) d -= 360;
                          if (d < -180) d += 360;
                          spinToAngle(currentAngleRef.current + d);
                        }
                      }}
                      className={cn(
                        "absolute top-1/2 left-1/2 overflow-hidden rounded-[1.6rem] sm:rounded-[2.2rem] bg-[#0b0b0b] transition-all duration-300",
                        isCenter ? "z-30 cursor-default" : "cursor-pointer",
                        isSide && "z-20",
                        !isCenter && !isSide && "z-10",
                        isCenter &&
                          accentColor === "amber" &&
                          "border-2 border-amber-400 shadow-[0_25px_60px_-10px_rgba(245,158,11,0.55),0_0_35px_rgba(245,158,11,0.3)]",
                        isCenter &&
                          accentColor === "blue" &&
                          "border-2 border-blue-400 shadow-[0_25px_60px_-10px_rgba(59,130,246,0.55),0_0_35px_rgba(59,130,246,0.3)]",
                        isCenter &&
                          accentColor === "orange" &&
                          "border-2 border-orange-400 shadow-[0_25px_60px_-10px_rgba(249,115,22,0.55),0_0_35px_rgba(249,115,22,0.3)]",
                        isCenter &&
                          !accentColor &&
                          "border-2 border-amber-400 shadow-[0_25px_60px_-10px_rgba(245,158,11,0.55),0_0_35px_rgba(245,158,11,0.3)]",
                        !isCenter &&
                          "border border-white/15 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.9)]",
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
                          src={screenSrc}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 260px, 340px"
                          className="object-cover select-none pointer-events-none"
                          priority={i < 4}
                          style={{
                            imageRendering: "-webkit-optimize-contrast",
                            transform: "translateZ(0)",
                            backfaceVisibility: "hidden",
                          }}
                        />

                        {/* Side facet perspective shadow */}
                        {!isCenter && (
                          <div
                            className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-300"
                            style={{ opacity: Math.min(0.52, (diff / 90) * 0.55) }}
                          />
                        )}

                        {/* Active card glare & ONLY authentic card number badge */}
                        {isCenter && (
                          <>
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.06] to-white/20 pointer-events-none" />
                            <div
                              className={cn(
                                "absolute top-2.5 right-2.5 z-20 flex items-center rounded-full bg-black/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold tracking-wider border pointer-events-none shadow-lg",
                                accentColor === "amber" &&
                                  "text-amber-300 border-amber-500/40 shadow-amber-950/40",
                                accentColor === "blue" &&
                                  "text-blue-300 border-blue-500/40 shadow-blue-950/40",
                                accentColor === "orange" &&
                                  "text-orange-300 border-orange-500/40 shadow-orange-950/40",
                                !accentColor &&
                                  "text-amber-300 border-amber-500/40 shadow-amber-950/40",
                              )}
                            >
                              <span>
                                {String(originalIndex + 1).padStart(2, "0")} /{" "}
                                {String(gallery.length).padStart(2, "0")}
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
          ) : (
            /* ── Fullscreen Flat Mode (Zero-Crop Artwork Showcase) ── */
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center justify-center flex-1 max-w-5xl w-full px-2 sm:px-14"
            >
              <div className="relative w-full h-[70vh] sm:h-[74vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/60 shadow-2xl">
                {hasMultiple && (
                  <div
                    className={cn(
                      "absolute top-3 right-3 z-20 rounded-full bg-black/85 px-3 py-1 text-[11px] font-mono font-bold border shadow-lg",
                      accentColor === "amber" && "text-amber-300 border-amber-500/40",
                      accentColor === "blue" && "text-blue-300 border-blue-500/40",
                      accentColor === "orange" && "text-orange-300 border-orange-500/40",
                      !accentColor && "text-amber-300 border-amber-500/40",
                    )}
                  >
                    {String(activeScreenIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                  </div>
                )}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={gallery[activeScreenIndex] || src}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="relative w-full h-full p-2 sm:p-4"
                  >
                    <Image
                      src={gallery[activeScreenIndex] || src}
                      alt={title || "Artwork preview"}
                      fill
                      priority
                      className="object-contain"
                      sizes="(max-width: 768px) 95vw, 1100px"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ── Bottom Section: Clean Title, Subtitle, and Interactive Thumbnails ── */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl z-50 flex flex-col items-center text-center px-4 pb-1"
          >
            {/* Title & Subtitle (Clean, Zero Duplicated Slide Numbers) */}
            <div className="flex flex-col items-center">
              {title && (
                <p className="text-sm sm:text-base font-bold text-white tracking-wide">
                  {title}
                </p>
              )}
              {subtitle && (
                <p className="text-xs text-neutral-400 mt-0.5 line-clamp-1 max-w-xl">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Quick-Jump Thumbnails Strip */}
            {hasMultiple && (
              <div className="mt-2.5 flex items-center gap-2 overflow-x-auto max-w-full px-2 py-1 no-scrollbar">
                {gallery.map((thumbSrc, idx) => {
                  const isActive = activeScreenIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        if (isPrismMode) {
                          spinToScreen(idx);
                        } else {
                          const targetBase = -idx * angleStep;
                          spinToAngle(targetBase);
                        }
                      }}
                      className={cn(
                        "relative h-11 w-11 sm:h-12 sm:w-12 flex-shrink-0 overflow-hidden rounded-xl border transition-all duration-200",
                        isActive
                          ? accentColor === "amber"
                            ? "border-amber-400 ring-2 ring-amber-400 scale-105 shadow-lg shadow-amber-500/30"
                            : accentColor === "blue"
                            ? "border-blue-400 ring-2 ring-blue-400 scale-105 shadow-lg shadow-blue-500/30"
                            : "border-orange-400 ring-2 ring-orange-400 scale-105 shadow-lg shadow-orange-500/30"
                          : "border-white/20 opacity-50 hover:opacity-100 hover:border-white/40",
                      )}
                      aria-label={`Jump to screen ${idx + 1}`}
                    >
                      <Image
                        src={thumbSrc}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
