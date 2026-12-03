"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useHorizontalTrack } from "@/lib/useHorizontalTrack";
import {
  Play,
  Eye,
  Instagram,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  AfterEffectsIcon,
  PhotoshopIcon,
  IllustratorIcon,
  FigmaIcon,
  DaVinciResolveIcon,
  RunwayIcon,
  CapCutIcon,
  GoogleFlowIcon,
  InDesignIcon,
  CanvaIcon,
} from "@/components/ui/TechIcons";
import { SectionCoverSlide } from "@/components/ui/SectionCoverSlide";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

// ─────────────────────────────────────────────────────────────────────────────
// DATA TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface VideoReel {
  id: string;
  title: string;
  client: string;
  badge: string;
  duration: string;
  videoUrl: string;
  poster: string;
}

interface GraphicDeck {
  name: string;
  tabLabel: string;
  slides: {
    src: string;
    caption: string;
  }[];
}

interface UISystem {
  name: string;
  tabLabel: string;
  screens: {
    src: string;
    title: string;
    tab: string;
  }[];
}

export function CreativeSection() {
  const totalSlides = 4; // Slide 01: Title Slide | Slide 02: Video | Slide 03: Graphic | Slide 04: UI/UX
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

  // ── 01. Video Section State ──────────────────────────────────────────────
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // ── 02. Graphic Section State ────────────────────────────────────────────
  const [activeDeckKey, setActiveDeckKey] = useState<string>("crown-cards");
  const [activeDeckSlide, setActiveDeckSlide] = useState(0);

  // ── 03. UI/UX Section State ──────────────────────────────────────────────
  const [activeUIKey, setActiveUIKey] = useState<string>("bahdinan-kiosk");
  const [activeUIScreenIndex, setActiveUIScreenIndex] = useState(0);

  // ── Fullscreen Lightbox State ────────────────────────────────────────────
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    title: string;
    subtitle: string;
    images: string[];
    initialIndex: number;
    accentColor: "amber" | "blue" | "orange";
    layout?: "prism" | "flat";
  }>({
    isOpen: false,
    title: "",
    subtitle: "",
    images: [],
    initialIndex: 0,
    accentColor: "amber",
    layout: "prism",
  });

  // ── Horizontal Track Motion Bound via useHorizontalTrack ─────────────────

  // ═══════════════════════════════════════════════════════════════════════════
  // ASSET DATA REPOSITORIES (100% Verified Files on Disk)
  // ═══════════════════════════════════════════════════════════════════════════

  // Craft 01: All 7 Real Commercial Video Releases (100% verified paths)
  const commercialVideos: VideoReel[] = [
    {
      id: "v-cb-ad",
      title: "Crown Barber — Official Commercial",
      client: "Crown Barber Studio",
      badge: "4K COMMERCIAL",
      duration: "0:45",
      videoUrl: "/images/instagram-post-pages/crownbarber.,app/post-5-explaning-app-with-animations-and-vido-Ai-ads/Crown-Barber-AD.mp4",
      poster: "/images/instagram-post-pages/crownbarber.,app/post-1-first-app-lunch-post/EN-lunch-post.png",
    },
    {
      id: "v-bc-ai",
      title: "Bahdinan Cars — AI Commercial",
      client: "Bahdinan Cars Enterprise",
      badge: "AI COMMERCIAL",
      duration: "0:38",
      videoUrl: "/images/bahdinan-cars/cars-Showrooms-scenario-video-AI.mp4",
      poster: "/images/bahdinan-cars/3_iPad_13_2064x2752/3_Showrooms.jpg",
    },
    {
      id: "v-cb-scenario",
      title: "Crown Barber — Customer Scenario",
      client: "Crown Barber Studio",
      badge: "AI SCENARIO",
      duration: "0:30",
      videoUrl: "/images/instagram-post-pages/crownbarber.,app/post-4-scenario-barbers-customer-video-AI/scenario-barbers-customer-video-AI.mp4",
      poster: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_01_choose_your_branch 1.png",
    },
    {
      id: "v-cb-tutorial",
      title: "Crown Barber — Booking Tutorial",
      client: "Crown Barber Studio",
      badge: "UX TUTORIAL",
      duration: "0:40",
      videoUrl: "/images/instagram-post-pages/crownbarber.,app/post-3-booking-tutorial-video/booking-tutorial.mp4",
      poster: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_02_choose_your_branch 2.png",
    },
    {
      id: "v-vs-launch",
      title: "ViraStack — Creating Modern Apps",
      client: "ViraStack Agency",
      badge: "AGENCY AD",
      duration: "0:35",
      videoUrl: "/images/instagram-post-pages/virastack.iq/post-1-creating-webstite-applicatiosn/vidoo-showing-craeting-websistes-applicatios.mp4",
      poster: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-1-websites-applications-systems.jpeg",
    },
    {
      id: "v-vs-menu",
      title: "ViraStack — Smart QR Digital Menu",
      client: "ViraStack Agency",
      badge: "B2B CAMPAIGN",
      duration: "0:28",
      videoUrl: "/images/instagram-post-pages/virastack.iq/post-5-still-using-papers-menu/is-your-menu-still-old.mp4",
      poster: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-1.jpeg",
    },
    {
      id: "v-zr-mockup",
      title: "Zana Rajab — 3D Device Motion",
      client: "ZanaRajab Motion Lab",
      badge: "3D MOTION",
      duration: "0:20",
      videoUrl: "/images/instagram-post-pages/zanarajab.builds/post-4-mockup-phone-video/mockup-phone-video.mp4",
      poster: "/images/instagram-post-pages/zanarajab.builds/post-6-3D-webstite-shoese-design-ui/3D-webstite-shoese-design-ui.jpeg",
    },
  ];

  // Craft 02: All 25 Graphic Campaign Slides across 5 Collections
  const graphicDecks: Record<string, GraphicDeck> = {
    "crown-cards": {
      name: "Crown Barber Social Deck",
      tabLabel: "Crown Social (7)",
      slides: [
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_01_choose_your_branch 1.png", caption: "Slide 01: Choose Your Preferred Branch" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_02_choose_your_branch 2.png", caption: "Slide 02: Select Your Top-Rated Barber" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_03_choose_your_branch 3.png", caption: "Slide 03: Pick Salon Service & Package" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_04_choose_your_branch 4.png", caption: "Slide 04: Choose Date & Available Slot" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_05_choose_your_branch 5.png", caption: "Slide 05: Instant Booking Confirmation" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_06_choose_your_branch 6.png", caption: "Slide 06: Track Real-Time Queue Position" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-2-cards-app-UI/slide_07_choose_your_branch 7.png", caption: "Slide 07: Live on App Store & Google Play" },
      ],
    },
    "crown-stands": {
      name: "Acrylic QR Table Stands",
      tabLabel: "QR Stands (5)",
      slides: [
        { src: "/images/instagram-post-pages/crownbarber.,app/QR-code-download-KU-dark.png", caption: "Acrylic Table Stand: Kurdish Dark Edition" },
        { src: "/images/instagram-post-pages/crownbarber.,app/QR-code-download-EN-dark.png", caption: "Acrylic Table Stand: English Dark Edition" },
        { src: "/images/instagram-post-pages/crownbarber.,app/QR-code-download-KU-light.png", caption: "Acrylic Table Stand: Kurdish Light Edition" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-1-first-app-lunch-post/EN-lunch-post.png", caption: "Salon Display Poster: English Edition" },
        { src: "/images/instagram-post-pages/crownbarber.,app/post-1-first-app-lunch-post/KU-lunch-post.png", caption: "Salon Display Poster: Kurdish Edition" },
      ],
    },
    "vira-services": {
      name: "ViraStack Agency Deck",
      tabLabel: "ViraStack (7)",
      slides: [
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-1-websites-applications-systems.jpeg", caption: "Card 01: Websites, Applications & Systems" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-2-menu-rsturatns-cafe.jpeg", caption: "Card 02: Restaurant & Cafe Digital Menus" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-3-digital-menu.jpeg", caption: "Card 03: Interactive Smart QR Technology" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-4-booking-system.jpeg", caption: "Card 04: Real-Time Booking Engines" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-5-bussnis-apllications-system.jpeg", caption: "Card 05: Custom ERP Business Applications" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-6-webApplications.jpeg", caption: "Card 06: Cloud-Native Web Applications" },
        { src: "/images/instagram-post-pages/virastack.iq/post-4-what-we-creates/card-7-cantact-us.jpeg", caption: "Card 07: Partner with ViraStack Agency" },
      ],
    },
    "vira-menu": {
      name: "Smart QR Digital Menu",
      tabLabel: "Digital Menu (5)",
      slides: [
        { src: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-1.jpeg", caption: "Card 01: Instant Contactless QR Scan" },
        { src: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-2.jpeg", caption: "Card 02: Multi-Language Dining Catalog" },
        { src: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-3.jpeg", caption: "Card 03: Real-Time Availability Engine" },
        { src: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-4.jpeg", caption: "Card 04: Interactive Food Photography" },
        { src: "/images/instagram-post-pages/virastack.iq/post-3-digetal-menu-cards-details-info/card-5.jpeg", caption: "Card 05: Zero App Installation Required" },
      ],
    },
    fieldsync: {
      name: "FieldSync Pro Operations",
      tabLabel: "FieldSync (1)",
      slides: [
        {
          src: "/images/instagram-post-pages/zanarajab.builds/post-3-FieldSync-Pro-UI/FieldSync-Pro-Ui-design.png",
          caption: "FieldSync Pro: Enterprise Logistics & KYC Operations System Deck",
        },
      ],
    },
    "shoes-3d": {
      name: "3D Footwear WebGL Lab",
      tabLabel: "3D Lab (1)",
      slides: [
        {
          src: "/images/instagram-post-pages/zanarajab.builds/post-6-3D-webstite-shoese-design-ui/3D-webstite-shoese-design-ui.jpeg",
          caption: "3D Footwear: Interactive WebGL Customizer & E-Commerce Deck",
        },
      ],
    },
    "vira-arch": {
      name: "Dining Architecture",
      tabLabel: "Infographic (1)",
      slides: [
        { src: "/images/instagram-post-pages/virastack.iq/post-2-digetal-menu/degital-menu-webstites.png", caption: "Infographic 01: Contactless Dining System Architecture" },
      ],
    },
  };

  const all27GraphicSlides = Object.values(graphicDecks).flatMap((d) => d.slides.map((s) => s.src));
  const currentDeck = graphicDecks[activeDeckKey] || graphicDecks["crown-cards"];
  const deckKeys = Object.keys(graphicDecks);
  const currentDeckIndex = Math.max(0, deckKeys.indexOf(activeDeckKey));

  // Craft 03: All 11 Pure iPhone Showroom & Salon Screens
  const uiSystems: Record<string, UISystem> = {
    "bahdinan-kiosk": {
      name: "Bahdinan Cars iPhone",
      tabLabel: "Bahdinan Cars (4)",
      screens: [
        { src: "/images/bahdinan-cars/2_iPhone_Large_1290x2796/1_Home.jpg", title: "Showroom App — Home Catalog", tab: "Home" },
        { src: "/images/bahdinan-cars/2_iPhone_Large_1290x2796/2_Specifications.jpg", title: "Vehicle Specs & Currency Breakdown", tab: "Specs" },
        { src: "/images/bahdinan-cars/2_iPhone_Large_1290x2796/3_Showrooms.jpg", title: "Verified Dealerships Directory", tab: "Showrooms" },
        { src: "/images/bahdinan-cars/2_iPhone_Large_1290x2796/4_Search.jpg", title: "Advanced Smart Car Filtering", tab: "Search" },
      ],
    },
    "crown-station": {
      name: "Crown Barber iPhone",
      tabLabel: "Crown Barber (7)",
      screens: [
        { src: "/images/crown-barber/IOS screens/slide_01_choose_your_branch 1.png", title: "Barbershop App — Choose Your Branch", tab: "Branch" },
        { src: "/images/crown-barber/IOS screens/slide_02_choose_your_branch 2.png", title: "Multi-Branch Active Barbers Roster", tab: "Barbers" },
        { src: "/images/crown-barber/IOS screens/slide_03_choose_your_branch 3.png", title: "Salon Service & Pricing Configuration", tab: "Services" },
        { src: "/images/crown-barber/IOS screens/slide_04_choose_your_branch 4.png", title: "Appointment Calendar & Time Blocks", tab: "Calendar" },
        { src: "/images/crown-barber/IOS screens/slide_05_choose_your_branch 5.png", title: "Real-Time Walk-In Customer Check-In", tab: "Check-In" },
        { src: "/images/crown-barber/IOS screens/slide_06_choose_your_branch 6.png", title: "Queue Monitor & Estimated Wait Time", tab: "Queue" },
        { src: "/images/crown-barber/IOS screens/slide_07_choose_your_branch 7.png", title: "Branch Revenue & Daily Operations", tab: "Analytics" },
      ],
    },
  };

  const all11UIScreens = Object.values(uiSystems).flatMap((s) => s.screens.map((item) => item.src));
  const currentUISystem = uiSystems[activeUIKey] || uiSystems["bahdinan-kiosk"];

  // Preload adjacent deck & UI screen images for zero-delay slide transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    const deckSlides = currentDeck.slides;
    const uiScreens = currentUISystem.screens;
    const toPreload = [
      deckSlides[(activeDeckSlide + 1) % deckSlides.length]?.src,
      deckSlides[(activeDeckSlide - 1 + deckSlides.length) % deckSlides.length]?.src,
      uiScreens[(activeUIScreenIndex + 1) % uiScreens.length]?.src,
      uiScreens[(activeUIScreenIndex - 1 + uiScreens.length) % uiScreens.length]?.src,
    ].filter(Boolean) as string[];

    toPreload.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [activeDeckSlide, activeUIScreenIndex, currentDeck.slides, currentUISystem.screens]);

  return (
    <section id="creative" className="relative bg-[#050505] text-textPrimary">
      {/* ── Vertical stack on mobile/tablet, Horizontal Pin-Scroll on desktop ── */}
      <div ref={containerRef} className="relative h-auto lg:h-[400vh]">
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
                  ? "radial-gradient(circle at 70% 50%, rgba(225,29,72,0.22) 0%, transparent 60%)"
                  : activeSlide === 3
                  ? "radial-gradient(circle at 70% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)"
                  : "radial-gradient(circle at 70% 50%, rgba(59,130,246,0.25) 0%, transparent 60%)",
            }}
          />

          {/* Sliding Track (4 Slides at 100vw each) */}
          <motion.div
            dir="ltr"
            style={{ x }}
            className={cn(
              "flex w-full h-auto flex-col lg:h-full lg:w-[400vw] flex-shrink-0 lg:will-change-transform",
              isRtl ? "lg:flex-row-reverse" : "lg:flex-row",
            )}
          >
            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 01: EDITORIAL SECTION COVER
               ═══════════════════════════════════════════════════════════════ */}
            <SectionCoverSlide
              dir={dir}
              lead={t.creative.coverLead}
              accent={t.creative.coverAccent}
              desc={t.creative.coverDesc}
              tags={t.creative.coverTags}
              accentTheme="rose"
              accentTextClass="bg-gradient-to-r from-red-500 via-rose-500 to-red-400 bg-clip-text text-transparent"
              bgAlt="Creative Design & Video Studio"
            />

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 02 (CRAFT 01): VIDEO EDITING & MOTION (CINEMA CRIMSON RED)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-full lg:w-screen h-auto lg:h-full py-12 sm:py-16 lg:py-0 flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#160205] via-[#0d0103] to-[#050001]">
              {/* Desktop Architectural Corner Number (Clear & Vibrant) */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-red-500/80 via-rose-500/50 to-red-500/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(239,68,68,0.35)]"
                aria-hidden="true"
              >
                01
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

              <div className="w-full lg:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative z-10">
                {/* Left: Info (Clean Projects-Standard Hierarchy) */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  {/* Discipline Pill */}
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-red-400 uppercase">
                      {t.creative.video.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.creative.video.titleLead}{" "}
                      <span className="bg-gradient-to-r from-red-400 via-rose-400 to-red-500 bg-clip-text text-transparent">
                        {t.creative.video.titleAccent}
                      </span>
                    </h2>
                    {/* Mobile Project Number (Same line as title, vibrant & clear) */}
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-red-500 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]"
                      aria-hidden="true"
                    >
                      01
                    </span>
                  </div>

                  {/* Software & Tools Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <AfterEffectsIcon className="h-3.5 w-3.5" />
                      <span>After Effects</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <DaVinciResolveIcon className="h-3.5 w-3.5" />
                      <span>DaVinci Resolve</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <RunwayIcon className="h-3.5 w-3.5" />
                      <span>Runway Gen-3 AI</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <CapCutIcon className="h-3.5 w-3.5 text-white" />
                      <span>CapCut</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-red-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <GoogleFlowIcon className="h-3.5 w-3.5" />
                      <span>Google Flow</span>
                    </span>
                  </div>

                  {/* Editorial Capabilities Highlights (Elegant Diamond Stars & Crisp Typography) */}
                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.creative.video.bullets.map((b) => (
                      <div key={b.title} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300">
                        <span className="text-red-500 font-bold text-sm select-none leading-none pt-0.5 flex-shrink-0 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]">
                          ✦
                        </span>
                        <span className="leading-snug">
                          <strong className="text-white font-semibold">{b.title}</strong> {b.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsVideoModalOpen(true)}
                      className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-bold text-xs sm:text-sm hover:scale-105 transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 active:scale-95"
                    >
                      <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-white" />
                      <span>{t.creative.video.cta}</span>
                    </button>

                    <a
                      href="https://www.instagram.com/zanarajab.builds"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Instagram @zanarajab.builds"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-200 hover:bg-red-500/20 hover:border-red-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                    </a>
                  </div>
                </div>

                {/* Right: Luxury Cinema Video Showcase (Portrait 4:5 Studio Ratio) */}
                <div className="w-full lg:w-1/2 flex flex-col items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  {/* Cinema Monitor Frame (4:5 Ratio) */}
                  <div className="relative w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px] aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-red-500/40 bg-gradient-to-b from-[#1c0307] to-[#0a0103] p-2 sm:p-2.5 shadow-2xl shadow-red-950/60 group">
                    <div className="relative w-full h-full rounded-xl sm:rounded-[1.25rem] overflow-hidden bg-black flex items-center justify-center">
                      <video
                        key={commercialVideos[selectedVideoIndex]?.videoUrl}
                        src={commercialVideos[selectedVideoIndex]?.videoUrl}
                        poster={commercialVideos[selectedVideoIndex]?.poster}
                        preload="metadata"
                        playsInline
                        muted
                        autoPlay
                        loop
                        className="w-full h-full object-cover"
                      />

                      {/* Click overlay to open full sound cinema modal */}
                      <button
                        onClick={() => setIsVideoModalOpen(true)}
                        className="absolute inset-0 bg-black/35 hover:bg-black/15 transition-colors flex items-center justify-center group/btn"
                        aria-label="Play video with sound in cinema modal"
                      >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl shadow-red-600/50 backdrop-blur-md transform transition-transform group-hover/btn:scale-110">
                          <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-white ml-0.5" />
                        </div>
                      </button>

                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-10">
                        <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold bg-red-600 text-white shadow-md">
                          {commercialVideos[selectedVideoIndex]?.badge}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono bg-black/80 backdrop-blur-md text-white border border-white/20">
                          {commercialVideos[selectedVideoIndex]?.client}
                        </span>
                      </div>

                      {/* Bottom Title Bar inside Player */}
                      <div className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5 pt-4 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10 flex items-center justify-between">
                        <p className="text-[11px] sm:text-xs font-bold text-white truncate">
                          {commercialVideos[selectedVideoIndex]?.title}
                        </p>
                        <span className="text-[9px] sm:text-[10px] font-mono text-red-300 ml-2 flex-shrink-0">
                          {selectedVideoIndex + 1} / {commercialVideos.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Clean, Non-Overflowing Video Navigator (Prev / Micro-Pills 1-7 / Next) */}
                  <div className="flex items-center justify-between w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px] px-1 mt-2.5">
                    <button
                      onClick={() =>
                        setSelectedVideoIndex(
                          (prev) => (prev - 1 + commercialVideos.length) % commercialVideos.length,
                        )
                      }
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white text-[10px] sm:text-xs font-mono transition-all"
                      aria-label="Previous Reel"
                    >
                      {isRtl ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
                      <span className="hidden xs:inline">Prev</span>
                    </button>

                    {/* Numbered Micro-Pills: [1] [2] [3] [4] [5] [6] [7] */}
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      {commercialVideos.map((video, idx) => (
                        <button
                          key={video.id}
                          onClick={() => setSelectedVideoIndex(idx)}
                          title={`${idx + 1}. ${video.title}`}
                          className={cn(
                            "h-6 w-6 sm:h-7 sm:w-7 rounded-full text-[10px] sm:text-xs font-mono font-bold transition-all flex items-center justify-center",
                            selectedVideoIndex === idx
                              ? "bg-red-600 text-white shadow-md shadow-red-600/50 scale-110"
                              : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/15",
                          )}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        setSelectedVideoIndex((prev) => (prev + 1) % commercialVideos.length)
                      }
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white text-[10px] sm:text-xs font-mono transition-all"
                      aria-label="Next Reel"
                    >
                      <span className="hidden xs:inline">Next</span>
                      {isRtl ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 03 (CRAFT 02): GRAPHIC DESIGN & CAMPAIGN DECKS (GOLD / AMBER)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-full lg:w-screen h-auto lg:h-full py-12 sm:py-16 lg:py-0 flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#160c02] via-[#090501] to-[#040200]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-8 lg:start-14 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-amber-400/60 via-amber-400/35 to-amber-400/10 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(251,191,36,0.25)]"
                aria-hidden="true"
              >
                02
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

              <div className="w-full lg:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative z-10">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  {/* Discipline Pill */}
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
                      {t.creative.graphic.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.creative.graphic.titleLead}{" "}
                      <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                        {t.creative.graphic.titleAccent}
                      </span>
                    </h2>
                    {/* Mobile Project Number */}
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-amber-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                      aria-hidden="true"
                    >
                      02
                    </span>
                  </div>

                  {/* Software & Tools Badges (All 5 with Authentic Icons & Unified Luxury Styling) */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <PhotoshopIcon className="h-3.5 w-3.5" />
                      <span>Photoshop</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <IllustratorIcon className="h-3.5 w-3.5" />
                      <span>Illustrator</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <InDesignIcon className="h-3.5 w-3.5" />
                      <span>InDesign</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <FigmaIcon className="h-3.5 w-3.5" />
                      <span>Figma</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-amber-500/40 text-neutral-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm transition-colors">
                      <CanvaIcon className="h-3.5 w-3.5" />
                      <span>Canva</span>
                    </span>
                  </div>

                  {/* Editorial Capabilities Highlights (Elegant Diamond Stars & Crisp Typography) */}
                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.creative.graphic.bullets.map((b) => (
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
                    <button
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          title: "Graphic Design & Campaign Decks",
                          subtitle: "Complete Collection: 27 High-Resolution Campaign Slides, Print Collateral & UI Decks",
                          images: all27GraphicSlides,
                          initialIndex: 0,
                          accentColor: "amber",
                          layout: "flat",
                        })
                      }
                      className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-xs sm:text-sm hover:scale-105 transition-all shadow-lg shadow-amber-500/25 active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>{t.creative.graphic.cta}</span>
                    </button>

                    <a
                      href="https://www.instagram.com/crownbarber.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Instagram @crownbarber.app"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 hover:border-amber-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                    </a>
                  </div>
                </div>

                {/* Right: Luxury Social Deck Flipper Showcase (Portrait 4:5 Native Ratio) */}
                <div className="w-full lg:w-1/2 flex flex-col items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  {/* Flipper Card Container (4:5 Deck Ratio) */}
                  <div className="relative w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px] aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-400/40 bg-gradient-to-b from-[#180a01] to-[#0a0400] p-2.5 sm:p-3.5 shadow-2xl shadow-amber-950/60 flex items-center justify-center group">
                    <div
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          title: currentDeck.name,
                          subtitle: currentDeck.slides[activeDeckSlide]?.caption || "",
                          images: currentDeck.slides.map((s) => s.src),
                          initialIndex: activeDeckSlide,
                          accentColor: "amber",
                          layout: "flat",
                        })
                      }
                      className="relative w-full h-full cursor-zoom-in rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center bg-black/40"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentDeck.slides[activeDeckSlide]?.src}
                          initial={{ opacity: 0, scale: 0.985 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.01 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={currentDeck.slides[activeDeckSlide]?.src || ""}
                            alt={currentDeck.slides[activeDeckSlide]?.caption || ""}
                            fill
                            sizes="(max-width: 640px) 320px, 420px"
                            className="object-contain"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Top Info Bar */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
                      <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold bg-black/85 text-amber-300 border border-amber-500/40 backdrop-blur-md">
                        {currentDeck.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold bg-amber-500 text-black shadow-md">
                        {String(activeDeckSlide + 1).padStart(2, "0")} / {String(currentDeck.slides.length).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Previous / Next Flip Arrows */}
                    {currentDeck.slides.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setActiveDeckSlide(
                              (activeDeckSlide - 1 + currentDeck.slides.length) % currentDeck.slides.length,
                            )
                          }
                          className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-black/80 border border-amber-500/30 text-amber-200 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all shadow-lg active:scale-95"
                          aria-label="Previous Slide"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() =>
                            setActiveDeckSlide((activeDeckSlide + 1) % currentDeck.slides.length)
                          }
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-black/80 border border-amber-500/30 text-amber-200 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all shadow-lg active:scale-95"
                          aria-label="Next Slide"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}

                    {/* Bottom Caption Pill */}
                    <div className="absolute bottom-2.5 inset-x-3 pointer-events-none z-10 flex items-center justify-center">
                      <p className="text-[10px] sm:text-xs font-mono font-medium text-amber-100/90 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/20 truncate max-w-full text-center">
                        {currentDeck.slides[activeDeckSlide]?.caption}
                      </p>
                    </div>
                  </div>

                  {/* Clean, Non-Overflowing Campaign Navigator (Prev / Micro-Pills 1-7 / Next) */}
                  <div className="flex items-center justify-between w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px] px-1 mt-2.5">
                    <button
                      onClick={() => {
                        const prevIdx = (currentDeckIndex - 1 + deckKeys.length) % deckKeys.length;
                        setActiveDeckKey(deckKeys[prevIdx]);
                        setActiveDeckSlide(0);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white text-[10px] sm:text-xs font-mono transition-all"
                      aria-label="Previous Campaign"
                    >
                      {isRtl ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
                      <span className="hidden xs:inline">Prev</span>
                    </button>

                    {/* Numbered Micro-Pills: [1] [2] [3] [4] [5] [6] [7] - ALL 7 VISIBLE, ZERO CLIPPING */}
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      {deckKeys.map((key, idx) => (
                        <button
                          key={key}
                          onClick={() => {
                            setActiveDeckKey(key);
                            setActiveDeckSlide(0);
                          }}
                          title={`${idx + 1}. ${graphicDecks[key].name}`}
                          className={cn(
                            "h-6 w-6 sm:h-7 sm:w-7 rounded-full text-[10px] sm:text-xs font-mono font-bold transition-all flex items-center justify-center",
                            activeDeckKey === key
                              ? "bg-amber-500 text-black shadow-md shadow-amber-500/50 scale-110"
                              : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/15",
                          )}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        const nextIdx = (currentDeckIndex + 1) % deckKeys.length;
                        setActiveDeckKey(deckKeys[nextIdx]);
                        setActiveDeckSlide(0);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white text-[10px] sm:text-xs font-mono transition-all"
                      aria-label="Next Campaign"
                    >
                      <span className="hidden xs:inline">Next</span>
                      {isRtl ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  {/* Active Campaign Title Pill (Shows exact name & slide count with zero clipping!) */}
                  <div className="flex items-center justify-center mt-1.5 w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[350px] lg:max-w-[370px] xl:max-w-[400px]">
                    <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] sm:text-[11px] font-mono font-bold truncate max-w-full">
                      <span className="text-amber-400">0{currentDeckIndex + 1}:</span>
                      <span className="text-white truncate">{currentDeck.name}</span>
                      <span className="text-amber-400/80 font-normal">({currentDeck.slides.length})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════
                SLIDE 04 (CRAFT 03): UI/UX & DESIGN SYSTEMS (ELECTRIC BLUE)
               ═══════════════════════════════════════════════════════════════ */}
            <div dir={dir} className="w-full lg:w-screen h-auto lg:h-full py-12 sm:py-16 lg:py-0 flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-[#020b18] via-[#01060e] to-[#000205]">
              {/* Desktop Architectural Corner Number */}
              <div
                className="hidden lg:block pointer-events-none absolute start-12 lg:start-16 top-20 lg:top-24 font-black font-mono text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-blue-400/80 via-blue-400/50 to-blue-400/20 select-none tracking-tighter drop-shadow-[0_0_20px_rgba(96,165,250,0.35)]"
                aria-hidden="true"
              >
                03
              </div>

              {/* Ambient Glow */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />

              <div className="w-full lg:h-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 lg:py-0 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative z-10">
                {/* Left: Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center flex-shrink-0">
                  {/* Discipline Pill */}
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
                      {t.creative.uiux.pill}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
                      {t.creative.uiux.titleLead}{" "}
                      <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                        {t.creative.uiux.titleAccent}
                      </span>
                    </h2>
                    {/* Mobile Project Number */}
                    <span
                      className="lg:hidden font-mono font-black text-2xl sm:text-3xl text-blue-400 select-none tracking-tighter flex-shrink-0 drop-shadow-[0_0_12px_rgba(96,165,250,0.6)]"
                      aria-hidden="true"
                    >
                      03
                    </span>
                  </div>

                  {/* Software & Tools Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm">
                      <FigmaIcon className="h-3.5 w-3.5" />
                      <span>Figma</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm">
                      <span>13&quot; iPad Kiosks</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-neutral-300 text-[11px] sm:text-xs font-semibold">
                      <span>Kurdish RTL Engine</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-neutral-300 text-[11px] sm:text-xs font-semibold">
                      <span>Design Tokens</span>
                    </span>
                  </div>

                  {/* Editorial Capabilities Highlights (Elegant Diamond Stars & Crisp Typography) */}
                  <div className="mb-3.5 sm:mb-4 lg:mb-6 space-y-2 sm:space-y-2.5 max-w-lg">
                    {t.creative.uiux.bullets.map((b) => (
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
                    <button
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          title: "UI/UX & Design Systems",
                          subtitle: "Complete Collection: 11 High-Resolution iPhone UI/UX Screens",
                          images: all11UIScreens,
                          initialIndex: 0,
                          accentColor: "blue",
                        })
                      }
                      className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold text-xs sm:text-sm hover:scale-105 transition-all shadow-lg shadow-blue-500/25 active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>{t.creative.uiux.cta}</span>
                    </button>

                    <a
                      href="https://www.instagram.com/bahdinancars.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Instagram @bahdinancars.app"
                      aria-label="Instagram @bahdinancars.app"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-200 hover:bg-blue-500/20 hover:border-blue-500/50 hover:scale-105 transition-all duration-200 shadow-md active:scale-95"
                    >
                      <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                    </a>
                  </div>
                </div>

                {/* Right: Authentic iPhone Hardware Mockup (9:19.5 Ratio) */}
                <div className="w-full lg:w-1/2 flex flex-col items-center justify-center flex-shrink-0 mt-1 sm:mt-2 lg:mt-0">
                  <div className="relative w-[195px] xs:w-[215px] sm:w-[235px] lg:w-[245px] xl:w-[260px] aspect-[9/19.5] rounded-[2.2rem] sm:rounded-[2.6rem] p-2 sm:p-2.5 border-[3px] border-neutral-700 bg-neutral-900 shadow-2xl shadow-blue-950/60 group">
                    <div
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          title: currentUISystem.name,
                          subtitle: currentUISystem.screens[activeUIScreenIndex]?.title || "",
                          images: currentUISystem.screens.map((s) => s.src),
                          initialIndex: activeUIScreenIndex,
                          accentColor: "blue",
                          layout: "prism",
                        })
                      }
                      className="relative w-full h-full cursor-zoom-in rounded-[1.65rem] sm:rounded-[2rem] overflow-hidden bg-black flex items-center justify-center"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentUISystem.screens[activeUIScreenIndex]?.src}
                          initial={{ opacity: 0, scale: 0.985 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.01 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={currentUISystem.screens[activeUIScreenIndex]?.src || ""}
                            alt={currentUISystem.screens[activeUIScreenIndex]?.title || ""}
                            fill
                            sizes="(max-width: 640px) 240px, 280px"
                            className="object-contain"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Screen Switcher Tabs below iPhone Frame (Zero Overlap) */}
                  {currentUISystem.screens.length > 1 && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 px-2 py-1 rounded-xl bg-black/80 backdrop-blur-2xl border border-white/10 mt-2.5 max-w-[320px] sm:max-w-[390px]"
                    >
                      {currentUISystem.screens.map((scr, idx) => (
                        <button
                          key={scr.tab}
                          onClick={() => setActiveUIScreenIndex(idx)}
                          className={cn(
                            "px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-mono font-bold transition-all whitespace-nowrap",
                            activeUIScreenIndex === idx
                              ? "bg-blue-500 text-white shadow-md shadow-blue-500/40"
                              : "text-neutral-300 hover:text-white hover:bg-white/10",
                          )}
                        >
                          {scr.tab}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Clean UI System Switcher Pills */}
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-2 max-w-[320px] sm:max-w-[390px] py-0.5">
                    {Object.entries(uiSystems).map(([key, sys]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setActiveUIKey(key);
                          setActiveUIScreenIndex(0);
                        }}
                        className={cn(
                          "px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold transition-all whitespace-nowrap",
                          activeUIKey === key
                            ? "bg-blue-500 text-white shadow-md shadow-blue-500/40 scale-105"
                            : "bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10",
                        )}
                      >
                        {sys.tabLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Luxury Floating Pin Controller Pill (Creative: 01 to 04) ─── */}
          <div dir={dir} className="hidden lg:flex absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 items-center gap-3 sm:gap-5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-white/15 bg-black/85 backdrop-blur-2xl shadow-2xl z-30 pointer-events-auto">
            <span dir="ltr" className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5">
              <span
                className={cn(
                  "transition-colors duration-300",
                  activeSlide === 1 && "text-red-500",
                  activeSlide === 2 && "text-red-500",
                  activeSlide === 3 && "text-amber-400",
                  activeSlide === 4 && "text-blue-400",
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
                          i === 1 && "bg-red-500 shadow-red-500/50",
                          i === 2 && "bg-red-500 shadow-red-500/50",
                          i === 3 && "bg-amber-400 shadow-amber-400/50",
                          i === 4 && "bg-blue-400 shadow-blue-400/50",
                        )
                      : "w-2 bg-white/20 hover:bg-white/40",
                  )}
                  aria-label={`Jump to creative slide 0${i}`}
                />
              ))}
            </div>

            <div className="w-16 sm:w-32 h-1 bg-white/10 rounded-full overflow-hidden hidden xs:block">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: isRtl ? "right" : "left" }}
                className="h-full bg-gradient-to-r from-red-500 via-rose-500 via-amber-400 to-blue-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Luxury Cinema Video Player Modal ──────────────────────────────── */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-2xl"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              className="relative w-full max-w-4xl h-[86vh] sm:h-auto max-h-[92vh] flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-red-500/40 bg-[#0b0b0f] overflow-hidden shadow-2xl shadow-red-950/60"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-3.5 border-b border-white/10 bg-black/75 flex-shrink-0">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-base font-bold text-white truncate max-w-[200px] xs:max-w-xs sm:max-w-md">
                      {commercialVideos[selectedVideoIndex]?.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-red-300/80 font-mono truncate">
                      {commercialVideos[selectedVideoIndex]?.badge} &bull; {commercialVideos[selectedVideoIndex]?.client}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white hover:bg-white/15 transition-all flex-shrink-0 ml-2"
                  aria-label="Close Video"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Video Player Frame - Expands to fill height on mobile! */}
              <div className="relative flex-1 w-full bg-black flex items-center justify-center overflow-hidden min-h-[50vh] sm:min-h-0 sm:aspect-video">
                <video
                  key={commercialVideos[selectedVideoIndex]?.videoUrl}
                  src={commercialVideos[selectedVideoIndex]?.videoUrl}
                  poster={commercialVideos[selectedVideoIndex]?.poster}
                  preload="metadata"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain max-h-[72vh] sm:max-h-[68vh]"
                />
              </div>

              {/* Modal Bottom Controls: Previous / Next Video */}
              <div className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 border-t border-white/10 bg-black/75 flex-shrink-0">
                <button
                  onClick={() =>
                    setSelectedVideoIndex(
                      (selectedVideoIndex - 1 + commercialVideos.length) % commercialVideos.length,
                    )
                  }
                  className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-[11px] sm:text-xs font-semibold text-neutral-300 hover:bg-white/10 hover:text-white transition-all active:scale-95"
                >
                  {isRtl ? (
                    <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono font-bold text-red-400">
                    {String(selectedVideoIndex + 1).padStart(2, "0")} / {String(commercialVideos.length).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] text-neutral-400 hidden xs:inline">Reels</span>
                </div>

                <button
                  onClick={() =>
                    setSelectedVideoIndex((selectedVideoIndex + 1) % commercialVideos.length)
                  }
                  className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-[11px] sm:text-xs font-semibold text-neutral-300 hover:bg-white/10 hover:text-white transition-all active:scale-95"
                >
                  <span>Next</span>
                  {isRtl ? (
                    <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
        layout={lightboxState.layout || "prism"}
        accentColor={lightboxState.accentColor}
      />
    </section>
  );
}
