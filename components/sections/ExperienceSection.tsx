"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Instagram, Linkedin, Navigation } from "lucide-react";
import {
  ExcelIcon,
  GoogleSheetsIcon,
  GoogleMapsIcon,
} from "@/components/ui/TechIcons";
import { siteData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SectionCoverSlide } from "@/components/ui/SectionCoverSlide";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = 4; // Slide 01: Title Cover | Slide 02: Runaki | Slide 03: Library | Slide 04: Freelance & ViraStack
  const { t, dir } = useLanguage();
  const isRtl = dir === "rtl";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.001,
  });

  // 4 slides at 100vw each -> LTR: 0vw to -300vw | RTL: -300vw to 0vw
  const x = useTransform(
    smoothProgress,
    [0, 1],
    isRtl ? ["-300vw", "0vw"] : ["0vw", "-300vw"],
  );

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      const index = Math.min(
        Math.max(Math.round(latest * (totalSlides - 1)) + 1, 1),
        totalSlides,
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

  return (
    <section id="experience" className="relative bg-[#050505] text-textPrimary">
      {/* ── Horizontal Pin-Scroll Track (Title Slide + 3 Experience Panels) ─── */}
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
                activeSlide === 1 || activeSlide === 2
                  ? "radial-gradient(circle at 70% 50%, rgba(16,185,129,0.25) 0%, transparent 60%)"
                  : activeSlide === 3
                  ? "radial-gradient(circle at 70% 50%, rgba(139,92,246,0.25) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(6,182,212,0.25) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          {/* Sliding Track (4 Slides at 100vw each) */}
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
              lead={t.experience.coverLead}
              accent={t.experience.coverAccent}
              desc={t.experience.coverDesc}
              tags={t.experience.coverTags}
              accentTheme="emerald"
              accentTextClass="bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 bg-clip-text text-transparent"
              bgAlt="Field Leadership & Engineering Experience"
            />

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 02 (ROLE 01): TEAM LEADER — KYC & FIELD OPERATIONS (EMERALD)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#04160d] via-[#020b06] to-[#010503]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-emerald-400/80 via-emerald-400/50 to-emerald-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                aria-hidden="true"
              >
                01
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-14 sm:pt-16 lg:pt-0 pb-16 sm:pb-20 lg:pb-0 flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-10 xl:gap-14 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                      {t.experience.runaki.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.experience.runaki.titleLead}{" "}
                      <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        {t.experience.runaki.titleAccent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-emerald-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]"
                      aria-hidden="true"
                    >
                      01
                    </span>
                  </div>

                  <p className="mb-2.5 sm:mb-3 text-xs sm:text-sm lg:text-base font-medium text-emerald-200/80">
                    {t.experience.runaki.subtitle}
                  </p>

                  {/* Operations & Spatial Tools Badges (Single Clean Row) */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-2.5 sm:mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/40 text-neutral-200 text-[11px] font-semibold backdrop-blur-sm transition-colors">
                      <ExcelIcon className="h-3.5 w-3.5" />
                      <span>Excel</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/40 text-neutral-200 text-[11px] font-semibold backdrop-blur-sm transition-colors">
                      <GoogleSheetsIcon className="h-3.5 w-3.5" />
                      <span>Google Sheets</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/40 text-neutral-200 text-[11px] font-semibold backdrop-blur-sm transition-colors">
                      <GoogleMapsIcon className="h-3.5 w-3.5" />
                      <span>My Maps</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-emerald-500/40 text-neutral-200 text-[11px] font-semibold backdrop-blur-sm transition-colors">
                      <Navigation className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.experience.runaki.liveGps}</span>
                    </span>
                  </div>

                  {/* Unified 4-Column Metrics Strip */}
                  <div className="mb-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl">
                    {t.experience.runaki.metrics.map((m) => (
                      <div
                        key={m.value}
                        className="relative overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-950/30 px-3 py-2.5 backdrop-blur-md transition-colors hover:border-emerald-500/40"
                      >
                        <span className="block text-lg sm:text-xl font-black text-emerald-400 font-mono leading-none whitespace-nowrap">
                          {m.value}
                        </span>
                        <span className="mt-1.5 block text-[11px] font-medium text-neutral-300 leading-snug">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Operational Highlights */}
                  <div className="space-y-1.5 sm:space-y-2 max-w-lg">
                    {t.experience.runaki.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                        <span className="text-emerald-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(16,185,129,0.7)]">
                          ✦
                        </span>
                        <span className="leading-snug">
                          <strong className="text-white font-semibold">{b.title}</strong> {b.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Portrait Frame */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative group w-48 sm:w-64 md:w-72 lg:w-[340px] xl:w-[370px] aspect-[3/4] rounded-3xl border-2 border-emerald-500/35 bg-[#081a10]/90 p-2.5 sm:p-3 shadow-2xl shadow-emerald-950/50 backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black">
                      <Image
                        src="/images/personal/zana-suit-full-body.jpg"
                        alt="Zana Rajab Abdulrahman — Team Leader KYC & Field Operations"
                        fill
                        sizes="(max-width: 640px) 220px, (max-width: 1024px) 320px, 380px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-emerald-500/20 rounded-2xl pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-emerald-400/20 bg-black/80 backdrop-blur-md px-3 py-2 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{t.experience.runaki.cardTitle}</p>
                          <p className="text-[10px] text-emerald-300">{t.experience.runaki.cardSub}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-emerald-400">{t.experience.runaki.cardBadge}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 03 (ROLE 02): FINAL-YEAR INTERNSHIP — UOD LIBRARY (PURPLE)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#120822] via-[#090414] to-[#04010a]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-purple-400/80 via-purple-400/50 to-purple-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                aria-hidden="true"
              >
                02
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-14 sm:pt-16 lg:pt-0 pb-16 sm:pb-20 lg:pb-0 flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-10 xl:gap-14 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
                      {t.experience.library.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.experience.library.titleLead}{" "}
                      <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                        {t.experience.library.titleAccent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-purple-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                      aria-hidden="true"
                    >
                      02
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-5 text-xs sm:text-sm lg:text-base font-medium text-purple-200/80">
                    {t.experience.library.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.experience.library.bullets.map((b) => (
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
                      title="LinkedIn Profile"
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-purple-200 hover:bg-purple-500/20 hover:border-purple-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Linkedin className="h-4 w-4 text-purple-300" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>

                {/* Right: Graduation Frame */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative group w-48 sm:w-64 md:w-72 lg:w-[340px] xl:w-[370px] aspect-[3/4] rounded-3xl border-2 border-purple-500/35 bg-[#140822]/90 p-2.5 sm:p-3 shadow-2xl shadow-purple-950/50 backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black">
                      <Image
                        src="/images/personal/zana-gradation.jpeg"
                        alt="Final-Year Internship — University of Duhok Library"
                        fill
                        sizes="(max-width: 640px) 220px, (max-width: 1024px) 320px, 380px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-purple-500/20 rounded-2xl pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-purple-400/20 bg-black/80 backdrop-blur-md px-3 py-2 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">{t.experience.library.cardTitle}</p>
                          <p className="text-[10px] text-purple-300">{t.experience.library.cardSub}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-purple-400">{t.experience.library.cardBadge}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 04 (ROLE 03): FREELANCE & VIRASTACK STUDIO (CYAN)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#04151e] via-[#020b12] to-[#010508]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-cyan-400/80 via-cyan-400/50 to-cyan-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(6,182,212,0.35)]"
                aria-hidden="true"
              >
                03
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

              <div className="w-full h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-14 sm:pt-16 lg:pt-0 pb-16 sm:pb-20 lg:pb-0 flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-10 xl:gap-14 relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                      {t.experience.freelance.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.experience.freelance.titleLead}{" "}
                      <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                        {t.experience.freelance.titleAccent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-cyan-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                      aria-hidden="true"
                    >
                      03
                    </span>
                  </div>

                  <p className="mb-3 sm:mb-4 lg:mb-5 text-xs sm:text-sm lg:text-base font-medium text-cyan-200/80">
                    {t.experience.freelance.subtitle}
                  </p>

                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.experience.freelance.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-cyan-400 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(6,182,212,0.7)]">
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
                      href="https://www.instagram.com/virastack.iq"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Instagram @virastack.iq"
                      dir="ltr"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Instagram className="h-4 w-4 text-cyan-300" />
                      <span>@virastack.iq</span>
                    </a>
                  </div>
                </div>

                {/* Right: ViraStack Brand Card */}
                <div className="w-full lg:w-1/2 flex items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative group w-56 sm:w-64 md:w-80 lg:w-[360px] aspect-[4/3] rounded-3xl border-2 border-cyan-500/35 bg-[#06151f]/90 p-2.5 sm:p-3 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl transition-transform duration-500 hover:scale-[1.02]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black">
                      <Image
                        src="/images/instagram-post-pages/virastack.iq/virastack.iq-logo.jpeg"
                        alt="ViraStack Software Agency Brand & Logo"
                        fill
                        sizes="(max-width: 640px) 240px, (max-width: 1024px) 340px, 420px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-cyan-500/20 rounded-2xl pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Compact Floating Pin Controller Pill (Matching Projects & Creative) ── */}
          <div dir={dir} className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl z-30 pointer-events-auto">
            <span dir="ltr" className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5">
              <span
                className={cn(
                  "transition-colors duration-300",
                  activeSlide === 1 && "text-emerald-400",
                  activeSlide === 2 && "text-emerald-400",
                  activeSlide === 3 && "text-purple-400",
                  activeSlide === 4 && "text-cyan-400",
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
                          i === 1 && "bg-emerald-400 shadow-emerald-400/50",
                          i === 2 && "bg-emerald-400 shadow-emerald-400/50",
                          i === 3 && "bg-purple-400 shadow-purple-400/50",
                          i === 4 && "bg-cyan-400 shadow-cyan-400/50",
                        )
                      : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={`Jump to experience slide 0${i}`}
                />
              ))}
            </div>

            <div className="w-16 sm:w-32 h-1 bg-white/10 rounded-full overflow-hidden hidden xs:block">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: isRtl ? "right" : "left" }}
                className="h-full bg-gradient-to-r from-emerald-400 via-emerald-400 via-purple-400 to-cyan-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
