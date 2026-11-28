"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Linkedin } from "lucide-react";
import { siteData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionCoverSlide } from "@/components/ui/SectionCoverSlide";
import { useHorizontalTrack } from "@/lib/useHorizontalTrack";

export function AboutSection() {
  const totalSlides = 3; // Slide 01: Cover | Slide 02: BSc CS | Slide 03: Story & Languages
  const { t, dir } = useLanguage();
  const isRtl = dir === "rtl";
  const {
    containerRef,
    activeSlide,
    smoothProgress,
    x,
    scrollToSlide,
    handleTouchStart,
    handleTouchEnd,
  } = useHorizontalTrack({ totalSlides, isRtl });

  return (
    <section id="about" className="relative bg-[#050505] text-textPrimary">
      {/* ── Vertical stack on mobile/tablet, Horizontal Pin-Scroll on desktop ─── */}
      <div ref={containerRef} className="relative h-auto lg:h-[300vh]">
        <div
          dir="ltr"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-auto lg:sticky lg:top-0 lg:h-[100dvh] w-full overflow-visible lg:overflow-hidden flex flex-col justify-between bg-[#050505]"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="hidden lg:block pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                activeSlide === 1 || activeSlide === 2
                  ? "radial-gradient(circle at 70% 50%, rgba(139,92,246,0.25) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(245,158,11,0.2) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          {/* Sliding Track (3 Slides at 100vw each) */}
          <motion.div
            dir="ltr"
            style={{ x }}
            className={cn(
              "flex w-full h-auto flex-col lg:h-full lg:w-[300vw] flex-shrink-0 lg:will-change-transform",
              isRtl ? "lg:flex-row-reverse" : "lg:flex-row",
            )}
          >
            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 01: EDITORIAL SECTION COVER
               ═══════════════════════════════════════════════════════════════ */}
            <SectionCoverSlide
              dir={dir}
              lead={t.about.coverLead}
              accent={t.about.coverAccent}
              desc={t.about.coverDesc}
              tags={t.about.coverTags}
              accentTheme="purple"
              accentTextClass="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent"
              bgAlt="About Zana Rajab Abdulrahman"
            />

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 02 (ABOUT 01): ACADEMIC DEGREE & CAPSTONE (ROYAL PURPLE)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-full lg:w-screen h-auto lg:h-full py-12 sm:py-16 lg:py-0 flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#120520] via-[#090310] to-[#05010a]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-purple-400/80 via-purple-400/50 to-purple-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                aria-hidden="true"
              >
                01
              </div>

              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

              <div className="w-full lg:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative z-10">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
                      {t.about.degree.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.about.degree.titleLead}{" "}
                      <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                        {t.about.degree.titleAccent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-purple-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                      aria-hidden="true"
                    >
                      01
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-5 text-xs sm:text-sm lg:text-base font-medium text-purple-200/80">
                    {t.about.degree.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.about.degree.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-purple-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">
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
                      href={siteData.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-purple-200 hover:bg-purple-500/20 hover:border-purple-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Linkedin className="h-4 w-4 text-purple-300" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>

                {/* Right: Graduation Frame */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative group w-48 sm:w-64 md:w-72 lg:w-[340px] xl:w-[370px] aspect-[3/4] rounded-3xl border-2 border-purple-500/35 bg-[#160826]/90 p-2.5 sm:p-3 shadow-2xl shadow-purple-950/50 backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black">
                      <Image
                        src="/images/personal/zana-gradation.jpeg"
                        alt="Zana Rajab Abdulrahman Graduation — University of Duhok"
                        fill
                        sizes="(max-width: 640px) 220px, (max-width: 1024px) 320px, 380px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-purple-500/20 rounded-2xl pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-purple-400/20 bg-black/80 backdrop-blur-md px-3 py-2 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{t.about.degree.cardTitle}</p>
                          <p className="text-[10px] text-purple-300">{t.about.degree.cardSub}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-purple-400">2022–2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 03 (ABOUT 02): STORY, LANGUAGES & AVAILABILITY (SLATE / GOLD)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-full lg:w-screen h-auto lg:h-full py-12 sm:py-16 lg:py-0 flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#0c0c14] via-[#06060a] to-[#020204]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-amber-300/80 via-amber-400/45 to-amber-400/15 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                aria-hidden="true"
              >
                02
              </div>

              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

              <div className="w-full lg:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative z-10">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
                      {t.about.story.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.about.story.titleLead}{" "}
                      <span className="bg-gradient-to-r from-amber-300 via-neutral-100 to-white bg-clip-text text-transparent">
                        {t.about.story.titleAccent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-amber-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                      aria-hidden="true"
                    >
                      02
                    </span>
                  </div>

                  <p className="mb-3.5 sm:mb-4 lg:mb-5 text-xs sm:text-sm lg:text-base text-neutral-300/90 leading-relaxed max-w-lg">
                    {t.about.story.bio}
                  </p>

                  {/* Languages & Availability Highlights */}
                  <div className="mb-4 sm:mb-5 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.about.story.bullets.map((b) => (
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
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-black transition-all duration-200 hover:bg-neutral-200 hover:scale-105 shadow-lg shadow-white/10 active:scale-95"
                    >
                      <span>{t.about.story.cta}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right: Portrait Frame */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative group w-48 sm:w-64 md:w-72 lg:w-[340px] xl:w-[370px] aspect-[3/4] rounded-3xl border-2 border-white/15 bg-[#0e0e14]/90 p-2.5 sm:p-3 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black">
                      <Image
                        src="/images/personal/zana-with-kurdish-flags.jpg"
                        alt="Zana Rajab Abdulrahman — Engineering Philosophy & Heritage"
                        fill
                        sizes="(max-width: 640px) 220px, (max-width: 1024px) 320px, 380px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-white/15 bg-black/80 backdrop-blur-md px-3 py-2 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{t.about.story.cardTitle}</p>
                          <p className="text-[10px] text-neutral-400">{t.about.story.cardSub}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-emerald-400">{t.about.story.cardBadge}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Compact Floating Pin Controller Pill ─────────────────────────── */}
          <div dir={dir} className="hidden lg:flex absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 items-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl z-30 pointer-events-auto">
            <span dir="ltr" className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5">
              <span
                className={cn(
                  "transition-colors duration-300",
                  activeSlide === 1 && "text-purple-400",
                  activeSlide === 2 && "text-purple-400",
                  activeSlide === 3 && "text-amber-300",
                )}
              >
                0{activeSlide}
              </span>
              <span className="text-neutral-500">/</span>
              <span className="text-neutral-400">0{totalSlides}</span>
            </span>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  onClick={() => scrollToSlide(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    activeSlide === i
                      ? cn(
                          "w-6 shadow-md",
                          i === 1 && "bg-purple-400 shadow-purple-400/50",
                          i === 2 && "bg-purple-400 shadow-purple-400/50",
                          i === 3 && "bg-amber-300 shadow-amber-300/50",
                        )
                      : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={`Jump to about slide 0${i}`}
                />
              ))}
            </div>

            <div className="w-16 sm:w-32 h-1 bg-white/10 rounded-full overflow-hidden hidden xs:block">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: isRtl ? "right" : "left" }}
                className="h-full bg-gradient-to-r from-purple-400 via-purple-400 to-amber-300 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
