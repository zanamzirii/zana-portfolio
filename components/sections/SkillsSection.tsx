"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SectionCoverSlide } from "@/components/ui/SectionCoverSlide";
import {
  Smartphone,
  Server,
  PenTool,
  ShieldCheck,
  Code2,
  Users,
  Layers,
  Database,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { siteData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { AppleIcon } from "@/components/ui/BrandIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  FlutterIcon,
  DartIcon,
  SwiftIcon,
  FirebaseIcon,
  TypeScriptIcon,
  NodeIcon,
  ReactIcon,
  NextjsIcon,
  FigmaIcon,
  AfterEffectsIcon,
  IllustratorIcon,
  PhotoshopIcon,
  InDesignIcon,
  CanvaIcon,
  DaVinciResolveIcon,
  RunwayIcon,
  GoogleFlowIcon,
  GitIcon,
  AndroidIcon,
  GooglePlayIcon,
  TestFlightIcon,
  VSCodeIcon,
  PostmanIcon,
  CapCutIcon,
  XcodeIcon,
  AndroidStudioIcon,
  ExcelIcon,
  GoogleSheetsIcon,
  GoogleMapsIcon,
  GoogleEarthIcon,
  GoogleFormsIcon,
} from "@/components/ui/TechIcons";

// ─── Category Visual Styling ──────────────────────────────────────────────────

const categoryStyles: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    borderGlow: string;
    lineGlow: string;
    iconBg: string;
    hoverPill: string;
  }
> = {
  "Mobile & App Release": {
    icon: Smartphone,
    borderGlow: "hover:border-blue-500/40",
    lineGlow: "from-blue-500 via-sky-400 to-transparent",
    iconBg: "bg-blue-500/10 border-blue-500/25 text-blue-400",
    hoverPill: "hover:border-blue-500/40",
  },
  "Web, Cloud & Backend": {
    icon: Server,
    borderGlow: "hover:border-amber-500/40",
    lineGlow: "from-amber-500 via-orange-400 to-transparent",
    iconBg: "bg-amber-500/10 border-amber-500/25 text-amber-400",
    hoverPill: "hover:border-amber-500/40",
  },
  "Creative, UI/UX & AI Video": {
    icon: PenTool,
    borderGlow: "hover:border-rose-500/40",
    lineGlow: "from-red-500 via-rose-400 to-transparent",
    iconBg: "bg-rose-500/10 border-rose-500/25 text-rose-400",
    hoverPill: "hover:border-rose-500/40",
  },
  "QA, Security & Field Ops": {
    icon: ShieldCheck,
    borderGlow: "hover:border-emerald-500/40",
    lineGlow: "from-emerald-500 via-teal-400 to-transparent",
    iconBg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
    hoverPill: "hover:border-emerald-500/40",
  },
};

// ─── Authentic Brand Icon Matcher ─────────────────────────────────────────────

function getTechIcon(name: string) {
  const lower = name.toLowerCase();

  // Mobile & App Release
  if (lower.includes("flutter")) return FlutterIcon;
  if (lower.includes("dart")) return DartIcon;
  if (lower.includes("swift")) return SwiftIcon;
  if (lower.includes("android studio")) return AndroidStudioIcon;
  if (lower.includes("android")) return AndroidIcon;
  if (lower.includes("riverpod")) return Layers;
  if (lower.includes("xcode")) return XcodeIcon;
  if (lower.includes("apple") || lower.includes("app store")) return AppleIcon;
  if (lower.includes("google play")) return GooglePlayIcon;
  if (lower.includes("testflight")) return TestFlightIcon;

  // Web, Cloud & Backend
  if (lower.includes("next")) return NextjsIcon;
  if (lower.includes("react")) return ReactIcon;
  if (lower.includes("typescript")) return TypeScriptIcon;
  if (lower.includes("node")) return NodeIcon;
  if (lower.includes("firestore")) return Database;
  if (lower.includes("firebase") || lower.includes("cloud function")) return FirebaseIcon;
  if (lower.includes("api")) return PostmanIcon;
  if (lower.includes("vs code")) return VSCodeIcon;
  if (lower.includes("git")) return GitIcon;

  // Creative, UI/UX & AI Video
  if (lower.includes("figma")) return FigmaIcon;
  if (lower.includes("photoshop")) return PhotoshopIcon;
  if (lower.includes("illustrator")) return IllustratorIcon;
  if (lower.includes("indesign")) return InDesignIcon;
  if (lower.includes("canva")) return CanvaIcon;
  if (lower.includes("after effects")) return AfterEffectsIcon;
  if (lower.includes("davinci")) return DaVinciResolveIcon;
  if (lower.includes("capcut")) return CapCutIcon;
  if (lower.includes("runway")) return RunwayIcon;
  if (lower.includes("google flow")) return GoogleFlowIcon;

  // QA, Security & Field Ops
  if (lower.includes("excel")) return ExcelIcon;
  if (lower.includes("sheets")) return GoogleSheetsIcon;
  if (lower.includes("forms")) return GoogleFormsIcon;
  if (lower.includes("my maps")) return GoogleMapsIcon;
  if (lower.includes("earth")) return GoogleEarthIcon;
  if (lower.includes("rbac")) return Lock;
  if (lower.includes("uat")) return CheckCircle2;
  if (lower.includes("qa")) return ShieldCheck;
  if (lower.includes("leadership") || lower.includes("agent")) return Users;

  return Code2;
}

function SkillCategoryCard({
  category,
  displayTitle,
  items,
}: {
  category: string;
  displayTitle: string;
  items: string[];
}) {
  const style = categoryStyles[category] ?? {
    icon: Code2,
    borderGlow: "hover:border-blue-500/40",
    lineGlow: "from-blue-500 to-transparent",
    iconBg: "bg-blue-500/10 border-blue-500/25 text-blue-400",
    hoverPill: "hover:border-blue-500/40",
  };
  const CategoryIcon = style.icon;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0a0a0e]/95 backdrop-blur-xl p-5 sm:p-6 lg:p-7 shadow-xl transition-all duration-300 hover:bg-[#0e0e14] overflow-hidden ${style.borderGlow}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-60 group-hover:opacity-100 transition-opacity duration-300 ${style.lineGlow}`}
      />

      <div className="relative z-10">
        <div className="mb-4 sm:mb-5 flex items-center gap-3">
          <div
            className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${style.iconBg}`}
          >
            <CategoryIcon className="h-5 w-5" />
          </div>
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white">
            {displayTitle}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {items.map((item) => {
            const IconComponent = getTechIcon(item);
            return (
              <div
                key={item}
                dir="ltr"
                className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-neutral-200 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white cursor-default ${style.hoverPill}`}
              >
                <IconComponent className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                <span>{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Skills Section Component (Horizontal Pin-Scroll) ────────────────────────

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = 3; // Slide 01: Title Cover | Slide 02: Engineering | Slide 03: Creative & Field Ops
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

  // 3 slides at 100vw each -> LTR: 0vw to -200vw | RTL: -200vw to 0vw
  const x = useTransform(
    smoothProgress,
    [0, 1],
    isRtl ? ["-200vw", "0vw"] : ["0vw", "-200vw"],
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

  const engineeringPillars = siteData.skills.slice(0, 2);
  const creativeOpsPillars = siteData.skills.slice(2, 4);

  return (
    <section id="skills" className="relative bg-[#050505] text-textPrimary">
      <div ref={containerRef} className="relative h-[300vh] lg:h-[320vh]">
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
                  ? "radial-gradient(circle at 70% 50%, rgba(59,130,246,0.22) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(16,185,129,0.22) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          {/* Sliding Track (3 Slides at 100vw each) */}
          <motion.div
            dir="ltr"
            style={{ x }}
            className={cn(
              "flex h-full w-[300vw] flex-shrink-0",
              isRtl && "flex-row-reverse",
            )}
          >
            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 01: EDITORIAL SECTION COVER
               ═══════════════════════════════════════════════════════════════ */}
            <SectionCoverSlide
              dir={dir}
              lead={t.skills.coverLead}
              accent={t.skills.coverAccent}
              desc={t.skills.coverDesc}
              tags={t.skills.coverTags}
              accentTheme="sky"
              accentTextClass="bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400 bg-clip-text text-transparent"
              bgAlt="Technical & Creative Stack"
            />

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 02 (STACK 01): SOFTWARE ENGINEERING STACK (BLUE & AMBER)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#030b1a] via-[#02060f] to-[#010308]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-blue-400/80 via-sky-400/50 to-blue-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(59,130,246,0.35)]"
                aria-hidden="true"
              >
                01
              </div>

              <div className="w-full h-full max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-20 flex flex-col justify-center relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                <div className="mb-5 sm:mb-7">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
                      {t.skills.stack1Pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.skills.stack1Lead}{" "}
                      <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-amber-300 bg-clip-text text-transparent">
                        {t.skills.stack1Accent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-blue-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                      aria-hidden="true"
                    >
                      01
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                  {engineeringPillars.map((pillar) => (
                    <SkillCategoryCard
                      key={pillar.category}
                      category={pillar.category}
                      displayTitle={t.skills.categories[pillar.category] ?? pillar.category}
                      items={pillar.items}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 03 (STACK 02): CREATIVE STUDIO & FIELD OPS (ROSE & EMERALD)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-screen h-full flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#04140d] via-[#05090b] to-[#020305]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-emerald-400/80 via-teal-400/50 to-emerald-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(16,185,129,0.35)]"
                aria-hidden="true"
              >
                02
              </div>

              <div className="w-full h-full max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-20 flex flex-col justify-center relative z-10 overflow-y-auto no-scrollbar lg:overflow-y-visible">
                <div className="mb-5 sm:mb-7">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                      {t.skills.stack2Pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.skills.stack2Lead}{" "}
                      <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                        {t.skills.stack2Accent}
                      </span>
                    </h2>
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-emerald-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]"
                      aria-hidden="true"
                    >
                      02
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                  {creativeOpsPillars.map((pillar) => (
                    <SkillCategoryCard
                      key={pillar.category}
                      category={pillar.category}
                      displayTitle={t.skills.categories[pillar.category] ?? pillar.category}
                      items={pillar.items}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Compact Floating Pin Controller Pill ─────────────────────────── */}
          <div dir={dir} className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 sm:gap-5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl z-30 pointer-events-auto">
            <span dir="ltr" className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5">
              <span
                className={cn(
                  "transition-colors duration-300",
                  activeSlide === 1 && "text-blue-400",
                  activeSlide === 2 && "text-blue-400",
                  activeSlide === 3 && "text-emerald-400",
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
                          i === 1 && "bg-blue-400 shadow-blue-400/50",
                          i === 2 && "bg-blue-400 shadow-blue-400/50",
                          i === 3 && "bg-emerald-400 shadow-emerald-400/50",
                        )
                      : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={`Jump to skills slide 0${i}`}
                />
              ))}
            </div>

            <div className="w-16 sm:w-32 h-1 bg-white/10 rounded-full overflow-hidden hidden xs:block">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: isRtl ? "right" : "left" }}
                className="h-full bg-gradient-to-r from-blue-400 via-amber-400 to-emerald-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
