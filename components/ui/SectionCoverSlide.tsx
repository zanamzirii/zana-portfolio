"use client";

import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";

export type CoverAccentTheme = "blue" | "rose" | "emerald" | "sky" | "purple";

interface SectionCoverSlideProps {
  dir: "ltr" | "rtl";
  lead: string;
  accent: string;
  desc: string;
  tags: readonly string[];
  accentTheme: CoverAccentTheme;
  accentTextClass: string;
  bgAlt: string;
}

const themeConfig: Record<
  CoverAccentTheme,
  {
    chipDotClass: string;
    darkGlow: string;
    lightGlow: string;
  }
> = {
  blue: {
    chipDotClass: "bg-blue-400",
    darkGlow: "radial-gradient(circle at 50% 42%, rgba(59, 130, 246, 0.18) 0%, transparent 62%)",
    lightGlow: "radial-gradient(circle at 50% 42%, rgba(59, 130, 246, 0.14) 0%, transparent 65%)",
  },
  rose: {
    chipDotClass: "bg-rose-400",
    darkGlow: "radial-gradient(circle at 50% 42%, rgba(244, 63, 94, 0.18) 0%, transparent 62%)",
    lightGlow: "radial-gradient(circle at 50% 42%, rgba(244, 63, 94, 0.12) 0%, transparent 65%)",
  },
  emerald: {
    chipDotClass: "bg-emerald-400",
    darkGlow: "radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.18) 0%, transparent 62%)",
    lightGlow: "radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.12) 0%, transparent 65%)",
  },
  sky: {
    chipDotClass: "bg-sky-400",
    darkGlow: "radial-gradient(circle at 50% 42%, rgba(14, 165, 233, 0.18) 0%, transparent 62%)",
    lightGlow: "radial-gradient(circle at 50% 42%, rgba(14, 165, 233, 0.13) 0%, transparent 65%)",
  },
  purple: {
    chipDotClass: "bg-purple-400",
    darkGlow: "radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.18) 0%, transparent 62%)",
    lightGlow: "radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.12) 0%, transparent 65%)",
  },
};

export function SectionCoverSlide({
  dir,
  lead,
  accent,
  desc,
  tags,
  accentTheme,
  accentTextClass,
  bgAlt,
}: SectionCoverSlideProps) {
  const { isLight } = useTheme();
  const cfg = themeConfig[accentTheme];

  return (
    <div
      dir={dir}
      className="section-cover-slide w-full lg:w-screen py-20 sm:py-24 lg:py-0 lg:h-full flex-shrink-0 relative flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Moody Workspace Image (Hidden in Light Mode via cover-bg-layer) */}
      <div className="cover-bg-layer absolute inset-0 z-0">
        <Image
          src="/images/workspace-bg.jpg"
          alt={bgAlt}
          fill
          priority
          className="object-cover opacity-20 filter blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/75" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      </div>

      {/* Section Accent Radial Aura */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: isLight ? cfg.lightGlow : cfg.darkGlow }}
        aria-hidden="true"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center justify-center lg:pt-14 lg:pb-20">
        {/* Balanced Single-Line Editorial Heading */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black tracking-tight text-white leading-[1.14] mb-4 select-none">
          {lead}{" "}
          <span className={accentTextClass}>{accent}</span>
        </h2>

        {/* Crisp Description */}
        <p className="max-w-xl text-center text-[15px] sm:text-base md:text-lg text-neutral-300 leading-[1.7] font-normal mb-7">
          {desc}
        </p>

        {/* 3 Preview Highlight Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-[13px] font-medium text-neutral-200 backdrop-blur-sm"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${cfg.chipDotClass}`} />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
