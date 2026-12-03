export type Language = "en" | "ku" | "ar";

export const translations = {
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      creative: "Creative",
      experience: "Experience",
      skills: "Skills",
      about: "About",
      contact: "Contact",
      hireMe: "Hire Me →",
      scrollExplore: "Scroll or swipe to explore",
    },
    hero: {
      badge: "PORTFOLIO 2026 · COMPUTER SCIENCE BSc",
      iAm: "I AM",
      name: "ZANA RAJAB",
      roles: [
        "Full-Stack & Mobile Developer",
        "Team Leader & Operations",
        "QA & Software Testing Engineer",
        "Graphic Design & Video Editing",
      ],
      bio: "Computer Science graduate specializing in web, system, and mobile app development, UI/UX and graphic design, video editing, and professional social media management.",
      location: "Duhok, Kurdistan Region, Iraq",
      available: "Available for High-Impact Roles",
      cardRole: "Software Engineer & Team Lead",
      scrollToProjects: "Scroll to Projects",
    },
    projects: {
      coverEyebrow: "01 · Selected Platforms",
      coverLead: "My",
      coverAccent: "Projects",
      coverDesc:
        "Production mobile apps and web platforms built with Clean Architecture for startups, enterprises, and real users.",
      coverTags: ["Crown Barber", "Bahdinan Cars", "Time Cafe Zaxo"],
      crown: {
        subtitle: "Multi-Role Barber Booking & Operations Platform",
        bullets: [
          {
            title: "Solo-Engineered Startup:",
            desc: 'Evaluated as "Excellent" graduation project, scaled to production',
          },
          {
            title: "4.9 ★ Rating:",
            desc: "Live on Apple App Store, Google Play Store, and Web",
          },
          {
            title: "Multi-Role RBAC:",
            desc: "Customers, barbers, branch owners, and system administrators",
          },
          {
            title: "Rigorous QA Cycle:",
            desc: "Functional, regression, UAT, cross-device, and API testing",
          },
        ],
      },
      bahdinan: {
        subtitle: "Enterprise Automotive Marketplace",
        bullets: [
          {
            title: "Clean Architecture:",
            desc: "Riverpod, GoRouter, and Freezed for bulletproof predictability",
          },
          {
            title: "Cloud Functions v2:",
            desc: "Automated vehicle lifecycle, OTP auth & subscription tiers",
          },
          {
            title: "App Store Reviewed:",
            desc: "Successfully passed Apple App Store Review for production release",
          },
          {
            title: "Live Dealership Routing:",
            desc: "USD/IQD currency engine & direct WhatsApp inquiry",
          },
        ],
      },
      timeCafe: {
        subtitle: "Smart QR Digital Menu & Live Admin Platform",
        bullets: [
          {
            title: "End-to-End Client Delivery:",
            desc: "Built software infrastructure and custom physical QR stands",
          },
          {
            title: "QR Digital Menu Web App:",
            desc: "Fast mobile-optimized digital ordering for guests",
          },
          {
            title: "Real-Time Admin Dashboard:",
            desc: "Secure menu pricing, availability & kitchen orders",
          },
          {
            title: "Production Deployment:",
            desc: "Operating live on-site in Zakho, Kurdistan",
          },
        ],
      },
    },
    creative: {
      coverEyebrow: "02 · Creative Studio",
      coverLead: "My",
      coverAccent: "Creative",
      coverDesc:
        "Commercial 4K video ads, multi-slide social campaigns, iPhone app UI/UX, and full brand identities crafted across After Effects, Photoshop, and Figma.",
      coverTags: ["4K & AI Video", "27+ Campaign Slides", "iPhone UI/UX"],
      video: {
        pill: "Discipline 01 • Video & Motion",
        titleLead: "Motion &",
        titleAccent: "Video Editing",
        bullets: [
          {
            title: "Commercial 4K Production:",
            desc: "Multi-scene advertising for Crown Barber & brands",
          },
          {
            title: "Gen-AI Video Direction:",
            desc: "Cinematic AI scenario commercial for Bahdinan Cars",
          },
          {
            title: "Motion UI & Sound:",
            desc: "Dynamic UX walkthroughs & custom sound design",
          },
        ],
        cta: "Watch All 7 Reels",
        prev: "Prev",
        next: "Next",
        prevFull: "Previous",
        reelsLabel: "Reels",
      },
      graphic: {
        pill: "Discipline 02 • Graphic Design",
        titleLead: "Graphic Design &",
        titleAccent: "Campaign Decks",
        bullets: [
          {
            title: "Campaign Carousels:",
            desc: "27 high-converting 4:5 social decks in Photoshop & AI",
          },
          {
            title: "Acrylic QR Stands:",
            desc: "Dual dark & light physical stands deployed on-site",
          },
          {
            title: "Brand Visual Systems:",
            desc: "Kurdish & English vector typography",
          },
        ],
        cta: "Explore All 27 Slides",
        prev: "Prev",
        next: "Next",
      },
      uiux: {
        pill: "Discipline 03 • UI/UX Systems",
        titleLead: "UI/UX &",
        titleAccent: "Design Systems",
        bullets: [
          {
            title: 'Bahdinan 13" Kiosk:',
            desc: "Dual-panel car showroom & Kurdish RTL engine",
          },
          {
            title: "Crown Barber Station:",
            desc: "Multi-chair queue & appointment iPad interface",
          },
          {
            title: "Design Token Library:",
            desc: "Auto-layout component systems tested in production",
          },
        ],
        cta: "Explore All 11 Screens",
        prev: "Prev",
        next: "Next",
      },
    },
    experience: {
      coverEyebrow: "03 · Leadership & Operations",
      coverLead: "My",
      coverAccent: "Experience",
      coverDesc:
        "Governorate-scale field team leadership, university archive data operations, and full-stack agency delivery across Duhok and Kurdistan.",
      coverTags: ["Team Leadership", "University Archive", "ViraStack Agency"],
      runaki: {
        pill: "May 2026 — Sept 2026 • High Performance Co.",
        titleLead: "Team Leader —",
        titleAccent: "KYC & Field Ops",
        subtitle: "Runaki Project · Sarsink, Duhok Governorate (KRG Electricity)",
        liveGps: "Live GPS",
        metrics: [
          { value: "11", label: "Field Agents Led" },
          { value: "817 km²", label: "Zone Coverage" },
          { value: "18,002", label: "Sites Visited" },
          { value: "5,755", label: "KYC Completed" },
        ],
        bullets: [
          {
            title: "Live GPS & Route Planning:",
            desc: "Monitored live locations for all 11 agents and planned daily zones via My Maps, Google Maps & Google Earth",
          },
          {
            title: "Excel & Sheets Analytics:",
            desc: "Consolidated daily field reports, 10,019 leaflets & Phase 1–2 progress",
          },
        ],
        cardTitle: "Runaki Project",
        cardSub: "High Performance Co.",
        cardBadge: "11 Agents",
      },
      library: {
        pill: "Feb 2026 — May 2026 • University of Duhok",
        titleLead: "Final-Year",
        titleAccent: "Library Intern",
        subtitle: "University of Duhok Library · Bibliographic Systems & Metadata",
        bullets: [
          {
            title: "Metadata & Classification:",
            desc: "Entered and verified book titles, authors, classifications, and shelf locations",
          },
          {
            title: "AI-Assisted Research:",
            desc: "Used digital and AI tools to verify missing bibliographic records and improve accuracy",
          },
          {
            title: "Academic Evaluation:",
            desc: "Completed the final-year computer science internship with a Very Good rating",
          },
        ],
        cardTitle: "University of Duhok",
        cardSub: "Central Library Intern",
        cardBadge: "Very Good",
      },
      freelance: {
        pill: "2021 — Present • Remote & Duhok",
        titleLead: "Freelance &",
        titleAccent: "ViraStack Studio",
        subtitle: "Full-Stack Web Delivery, UI/UX Systems & Commercial Video",
        bullets: [
          {
            title: "Full-Stack Web Delivery:",
            desc: "Built & deployed Time Cafe Zaxo QR menu, admin dashboard & custom web apps (2021–Present)",
          },
          {
            title: "UI/UX & Brand Systems:",
            desc: "Designed mobile wireframes, Figma prototypes & App Store visuals (2024–Present)",
          },
          {
            title: "Commercial Video & Motion:",
            desc: "Edited promotional reels for automotive showrooms & real estate clients",
          },
        ],
      },
    },
    skills: {
      coverEyebrow: "04 · Technical Arsenal",
      coverLead: "My",
      coverAccent: "Skills",
      coverDesc:
        "Production-tested mobile frameworks, cloud backends, creative design studios, and field-operations toolchains.",
      coverTags: ["Flutter & Next.js", "Firebase & Cloud", "Adobe & Figma"],
      stack1Pill: "Stack 01 • Software Engineering",
      stack1Lead: "Mobile, Web &",
      stack1Accent: "Cloud Stack",
      stack2Pill: "Stack 02 • Creative & Field Operations",
      stack2Lead: "Design, AI Video &",
      stack2Accent: "Operations",
      categories: {
        "Mobile & App Release": "Mobile & App Release",
        "Web, Cloud & Backend": "Web, Cloud & Backend",
        "Creative, UI/UX & AI Video": "Creative, UI/UX & AI Video",
        "QA, Security & Field Ops": "QA, Security & Field Ops",
      } as Record<string, string>,
    },
    about: {
      coverEyebrow: "05 · Profile & Education",
      coverLead: "About",
      coverAccent: "Me",
      coverDesc:
        "Computer Science graduate from the University of Duhok bridging software engineering, creative direction, and field leadership.",
      coverTags: ["BSc Computer Science", "Excellent Capstone", "Trilingual Builder"],
      degree: {
        pill: "2022 – July 2026 • University of Duhok",
        titleLead: "BSc in",
        titleAccent: "Computer Science",
        subtitle: "College of Science · Academic Distinctions & Core CS",
        bullets: [
          {
            title: "Graduation Project — Excellent:",
            desc: "Barber Shop Management Mobile App (Crown Barber)",
          },
          {
            title: "Final-Year Internship — Very Good:",
            desc: "University of Duhok Library (Feb–May 2026)",
          },
          {
            title: "Web Design — Very Good:",
            desc: "Dynamic responsive web systems & UI engineering",
          },
          {
            title: "Core Computer Science:",
            desc: "Algorithms, Data Structures, Relational DB, OS & Networking",
          },
        ],
        cardTitle: "University of Duhok",
        cardSub: "BSc Computer Science",
      },
      story: {
        pill: "Identity, Values & Languages",
        titleLead: "Building Beyond",
        titleAccent: "the Screen",
        bio: "Born and raised in Duhok, I'm driven by turning ideas into products people actually enjoy using — combining clean software engineering, sharp visual design, and hands-on team leadership from concept to launch.",
        bullets: [
          {
            title: "Languages:",
            desc: "Kurdish (Native), English (IELTS 5.0 / CEFR B1), Arabic (Working)",
          },
          {
            title: "Availability:",
            desc: "Remote, Hybrid & Relocation across Kurdistan, Iraq & Global",
          },
        ],
        cta: "Get in Touch",
        cardTitle: "Zana Rajab",
        cardSub: "Duhok, Kurdistan Region",
        cardBadge: "Available",
      },
    },
    contact: {
      label: "Contact",
      title: "Let’s Work Together",
      subtitle: "Have a project, a role, or just want to talk? I’m listening.",
      email: "Email",
      copyEmail: "Copy email",
      phoneLabel: "Phone Numbers (Direct & WhatsApp)",
      secondary: "Secondary",
      locationLabel: "Location",
      locationValue: "Duhok, Kurdistan Region, Iraq",
      available: "Available for Remote Work",
      findMe: "Find me online",
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "your@email.com",
        subject: "Subject",
        subjectPlaceholder: "What is this about?",
        message: "Message",
        messagePlaceholder: "Tell me about your project or role...",
        submit: "Send Message",
        sending: "Sending...",
        successTitle: "Message received.",
        successDesc: "I’ll get back to you within 24 hours.",
        sendAnother: "Send another message",
        errorMsg: "Something went wrong. Please email me directly or reach out on WhatsApp.",
      },
    },
    footer: {
      builtBy: "Designed & built by",
      rights: "All rights reserved",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // KURDISH BAHDINI (کوردی بەهدینی — ڕەسەن وەک خەڵکێ دهۆک و زاخۆ دئاخڤن)
  // ═══════════════════════════════════════════════════════════════════════════
  ku: {
    nav: {
      home: "سەرەکی",
      projects: "پڕۆژە",
      creative: "داهێنان",
      experience: "سەربۆر",
      skills: "شیان",
      about: "دەربارەی من",
      contact: "پەیوەندی",
      hireMe: "پەیوەندیێ بکە ←",
      scrollExplore: "سکرۆل بکە بۆ دیتنێ",
    },
    hero: {
      badge: "پۆرتفۆلیۆ 2026 · بەکالۆریۆس ل زانستێن کۆمپیوتەری",
      iAm: "ئەز",
      name: "زانا رجب",
      roles: [
        "گەشەپێدەرێ ئەپێن مۆبایل و وێبی",
        "سەرکردێ تیمی و ئۆپەراسیۆنان",
        "ئەندازیارێ تاقیکرن و کوالێتیێ (QA)",
        "دیزاینەرێ گرافیک و مۆنتاژا ڤیدیۆیان",
      ],
      bio: "دەرچوویێ زانستێن کۆمپیوتەری؛ دروستکرنا وێب سایت، سیستەم و ئەپلیکەیشنێن مۆبایلێ، دیزاینا UI/UX و گڕافیک، مۆنتاژا ڤیدیۆیان، و بڕێڤەبرنا سۆشیال میدیایێ ب شێوازەکێ پڕۆفێشناڵ.",
      location: "دهۆک، هەرێما کوردستانێ، عێراق",
      available: "بەردەستم بۆ کارێن گرنگ",
      cardRole: "ئەندازیارێ پرۆگرامان و سەرکردێ تیمی",
      scrollToProjects: "بۆ پڕۆژەیان وەرە خوارێ",
    },
    projects: {
      coverEyebrow: "01 · پڕۆژەیێن سەرەکی",
      coverLead: "پڕۆژەیێن",
      coverAccent: "من",
      coverDesc:
        "ئەپێن مۆبایل و پلاتفۆرمێن وێب یێن پێشکەفتی کو ب Clean Architecture بۆ کۆمپانی و بازارێن ڕاستەقینە هاتینە دروستکرن.",
      coverTags: ["Crown Barber", "Bahdinan Cars", "Time Cafe Zaxo"],
      crown: {
        subtitle: "سیستەمێ حجزا سەرتراشخانان و ڕێڤەبرنا کاران",
        bullets: [
          {
            title: "ستارتئەپەکێ سەربەخۆ:",
            desc: 'وەک پڕۆژێ دەرچوونێ ب پلەیا "نایاب" هاتە هەلسەنگاندن و بوو کارەکێ ڕاستەقینە',
          },
          {
            title: "هەلسەنگاندنا 4.9 ★:",
            desc: "نها ل Apple App Store و Google Play و وێبی ب شێوەیەکێ ڕاستەوخۆ کاردکەت",
          },
          {
            title: "دەستەلاتێن فرە-ڕۆل (RBAC):",
            desc: "کڕیار، سەرتراش، خودانێن لقی و ئەدمینێن سیستەمی",
          },
          {
            title: "تاقیکرنا تەمام یا QA:",
            desc: "تاقیکرنا کارایی، کێماسیان، UAT، ئامێرێن جودا و API",
          },
        ],
      },
      bahdinan: {
        subtitle: "بازارێ دیجیتاڵی یێ ترۆمبێلان ل عێراقێ",
        bullets: [
          {
            title: "Clean Architecture:",
            desc: "بکارئینانا Riverpod و GoRouter و Freezed ژ بۆ سیستەمەکێ بهێز",
          },
          {
            title: "Cloud Functions v2:",
            desc: "ڕێڤەبرنا ئۆتۆماتیکی یا ترۆمبێلان، پشتڕاستکرنا OTP و ئابۆنەیا پێشانگەهان",
          },
          {
            title: "پەسەندکری ل App Store:",
            desc: "ب سەرکەفتی د پێداچوونا فەرمی یا Apple App Store دا دەرباز بوو",
          },
          {
            title: "پەیوەندیا ڕاستەوخۆ دگەل پێشانگەهان:",
            desc: "گوهۆڕینا دراڤێ USD/IQD و پەیوەندیا ڕاستەوخۆ ب واتساپی",
          },
        ],
      },
      timeCafe: {
        subtitle: "مینویا زیرەک یا QR و داشبۆردێ ڕاستەوخۆ",
        bullets: [
          {
            title: "کارێ تەمام ژ بۆ کڕیاری:",
            desc: "دروستکرنا سیستەمێ وێبی و ستاندێن QR یێن ل سەر مێزان",
          },
          {
            title: "مینویا QR ل سەر وێبی:",
            desc: "مێڤان دشێن ب لەز و ب ساناهی ل سەر مۆبایلێ داخوازیێ بکەن",
          },
          {
            title: "داشبۆردێ ڕاستەوخۆ:",
            desc: "گوهۆڕینا بها، دیارکرنا خارنێن بەردەست و داخوازیێن مەتبەخێ",
          },
          {
            title: "ل سەر کاری یە:",
            desc: "نها ل کافێیا تایم ل زاخۆ ب شێوەیەکێ ڕاستەوخۆ کاردکەت",
          },
        ],
      },
    },
    creative: {
      coverEyebrow: "02 · ستۆدیۆیا داهێنانێ",
      coverLead: "داهێنانێن",
      coverAccent: "من",
      coverDesc:
        "ڕیکلامێن ڤیدیۆیی یێن 4K، پۆست و دیزاینێن سۆشیال میدیایێ، دیزاینا UI/UX بۆ ئەپێن ئایفۆنی و براندکرنا تەمام ب After Effects، Photoshop و Figma.",
      coverTags: ["ڤیدیۆیا 4K و AI", "27+ دیزاینێن سۆشیالێ", "دیزاینا ئایفۆن UI/UX"],
      video: {
        pill: "بەشێ 01 • ڤیدیۆ و مۆشن",
        titleLead: "مۆشن و",
        titleAccent: "مۆنتاژا ڤیدیۆیان",
        bullets: [
          {
            title: "بەرهەمئینانا ڤیدیۆیا 4K:",
            desc: "ڕیکلامێن پرۆفیشناڵ یێن فرە-دیمەن ژ بۆ Crown Barber و براندان",
          },
          {
            title: "دەرهێنانا ڤیدیۆیا AI:",
            desc: "ڕیکلاما سینەمایی ب زیرەکیا دەستکرد ژ بۆ Bahdinan Cars",
          },
          {
            title: "مۆشن گرافیک و دەنگ:",
            desc: "نیشاندانا ئەپان ب ئەنیمەیشن و دەنگەکێ تایبەت",
          },
        ],
        cta: "هەمی 7 ڤیدیۆیان ببینە",
        prev: "پێشتر",
        next: "پاشتر",
        prevFull: "یێ پێشتر",
        reelsLabel: "ڤیدیۆ",
      },
      graphic: {
        pill: "بەشێ 02 • دیزاینا گرافیک",
        titleLead: "دیزاینا گرافیک و",
        titleAccent: "پۆستێن سۆشیال میدیایێ",
        bullets: [
          {
            title: "پۆستێن سلایدان:",
            desc: "27 دیزاینێن 4:5 یێن پڕفرۆش ب Photoshop و Illustrator",
          },
          {
            title: "ستاندێن QR یێن ئەکرێلیک:",
            desc: "ستاندێن ڕەش و سپی یێن چاپکری کو ل سەر مێزێن کاری هاتینە دانان",
          },
          {
            title: "دیزاینا براندان:",
            desc: "تایپۆگرافیا ڤێکتەر یا کوردی و ئینگلیزی",
          },
        ],
        cta: "هەمی 27 دیزاینان ببینە",
        prev: "پێشتر",
        next: "پاشتر",
      },
      uiux: {
        pill: "بەشێ 03 • سیستەمێن UI/UX",
        titleLead: "سیستەمێن",
        titleAccent: "UI/UX و دیزاینێ",
        bullets: [
          {
            title: 'شاشا 13 ئینچی یا Bahdinan:',
            desc: "ڕووکارێ پێشانگەها ترۆمبێلان دگەل زمانێ کوردی RTL",
          },
          {
            title: "سیستەمێ Crown Barber:",
            desc: "ڕووکارێ ئایپادێ ژ بۆ حجزا و نۆرەیا سەرتراشان",
          },
          {
            title: "کۆمپۆنێنتێن Figma:",
            desc: "دیزاینێن ڕێکوپێک و تاقیکری بۆ کارێ ڕاستەقینە",
          },
        ],
        cta: "هەمی 11 شاشان ببینە",
        prev: "پێشتر",
        next: "پاشتر",
      },
    },
    experience: {
      coverEyebrow: "03 · سەربۆر و سەرکردایەتی",
      coverLead: "سەربۆرا",
      coverAccent: "من",
      coverDesc:
        "سەرکردایەتیا تیمێن مەیدانی ل سەر ئاستێ پارێزگەهێ، کارێ داتا و ئەرشیڤێ زانکۆیێ، و ڕێڤەبرنا پڕۆژەیێن ئاژانس و فریلانسی ل دهۆکێ.",
      coverTags: ["سەرکردایەتیا تیمی", "ئەرشیڤێ زانکۆیێ", "ئاژانسا ViraStack"],
      runaki: {
        pill: "گولان 2026 — ئەیلوول 2026 • کۆمپانیا High Performance",
        titleLead: "سەرکردێ تیمی —",
        titleAccent: "KYC و کارێن مەیدانی",
        subtitle: "پڕۆژێ ڕووناکی · سەرسنک، پارێزگەها دهۆکێ (کارەبا حکومەتێ)",
        liveGps: "GPS یا ڕاستەوخۆ",
        metrics: [
          { value: "11", label: "کارمەندێن تیمی" },
          { value: "817 کم²", label: "ڕووبەرێ کاری" },
          { value: "18,002", label: "سەرەدانێن مالان" },
          { value: "5,755", label: "تۆمارێن KYC" },
        ],
        bullets: [
          {
            title: "چاڤدێریا GPS و نەخشەسازی:",
            desc: "دیتنا جهێ ڕاستەوخۆ یێ هەمی 11 کارمەندان و دانانا پلانا ڕۆژانە ب My Maps، Google Maps و Google Earth",
          },
          {
            title: "شیکارکرنا داتایان ب Excel و Sheets:",
            desc: "کۆمکرنا ڕاپۆرتێن ڕۆژانە، بەلاڤکرنا 10,019 نامیلکان و پێشکەفتنا هەردوو قۆناغان",
          },
        ],
        cardTitle: "پڕۆژێ ڕووناکی",
        cardSub: "کۆمپانیا High Performance",
        cardBadge: "11 کارمەند",
      },
      library: {
        pill: "شوبات 2026 — گولان 2026 • زانکۆیا دهۆکێ",
        titleLead: "ڕاهێنانا قۆناغا دوماهیێ",
        titleAccent: "پەرتووکخانا ناڤەندی",
        subtitle: "پەرتووکخانا زانکۆیا دهۆکێ · سیستەمێن داتا و زانیاریێن پەرتووکان",
        bullets: [
          {
            title: "تۆمارکرن و پۆلێنکرنا پەرتووکان:",
            desc: "تۆمارکرن و پشتڕاستکرنا ناڤێن پەرتووکان، نڤیسەران، پۆلێن و جهێن ڕەفان",
          },
          {
            title: "لێگەڕیانا ب هاریکاریا AI:",
            desc: "بکارئینانا پڕۆگرامێن زیرەکیا دەستکرد ژ بۆ دیتن و ڕاستڤەکرنا زانیاریێن پەرتووکان",
          },
          {
            title: "هەلسەنگاندنا ئەکادیمی:",
            desc: 'تمامکرنا ڕاهێنانا قۆناغا چوارێ ب پلەیا "گەلەک باش" (Very Good)',
          },
        ],
        cardTitle: "زانکۆیا دهۆکێ",
        cardSub: "پەرتووکخانا ناڤەندی",
        cardBadge: "گەلەک باش",
      },
      freelance: {
        pill: "2021 — نها • دوور و ل دهۆکێ",
        titleLead: "کارێ سەربەخۆ و",
        titleAccent: "ئاژانسا ViraStack",
        subtitle: "گەشەپێدانا وێب، دیزاینا UI/UX و ڤیدیۆیێن بازرگانی",
        bullets: [
          {
            title: "دروستکرنا وێب-ئەپان:",
            desc: "دروستکرن و بەلاڤکرنا مینویا QR یا Time Cafe Zaxo و داشبۆردێ ئەدمینی (2021–نها)",
          },
          {
            title: "دیزاینا UI/UX و براندان:",
            desc: "دروستکرنا وایەرفرەیمێن مۆبایلێ، پرۆتۆتایپێن Figma و گرافیکێن App Store (2024–نها)",
          },
          {
            title: "ڤیدیۆیێن بازرگانی و مۆشن:",
            desc: "مۆنتاژکرنا ڕیکلامێن ڤیدیۆیی ژ بۆ پێشانگەهێن ترۆمبێلان و کۆمپانیێن عەقاراتان",
          },
        ],
      },
    },
    skills: {
      coverEyebrow: "04 · شیان و تەکنەلۆژیا",
      coverLead: "شیانێن",
      coverAccent: "من",
      coverDesc:
        "تەکنەلۆژیایێن پێشکەفتی بۆ ئەپێن مۆبایل و وێب، سیستەمێن کلاود، ئامرازێن دیزاین و AI، و پرۆگرامێن کارێ مەیدانی.",
      coverTags: ["Flutter و Next.js", "Firebase و کلاود", "Adobe و Figma"],
      stack1Pill: "بەشێ 01 • ئەندازیاریا سۆفتوێری",
      stack1Lead: "مۆبایل، وێب و",
      stack1Accent: "کلاود",
      stack2Pill: "بەشێ 02 • داهێنان و کارێن مەیدانی",
      stack2Lead: "دیزاین، ڤیدیۆیا AI و",
      stack2Accent: "ئۆپەراسیۆن",
      categories: {
        "Mobile & App Release": "مۆبایل و بەلاڤکرن ل ستۆران",
        "Web, Cloud & Backend": "وێب، کلاود و باک-ئێند",
        "Creative, UI/UX & AI Video": "دیزاین، UI/UX و ڤیدیۆیا AI",
        "QA, Security & Field Ops": "تاقیکرنا QA، ئاسایش و کارێ مەیدانی",
      } as Record<string, string>,
    },
    about: {
      coverEyebrow: "05 · ناسنامە و خواندن",
      coverLead: "دەربارەی",
      coverAccent: "من",
      coverDesc:
        "دەرچوویێ زانستێن کۆمپیوتەری ل زانکۆیا دهۆکێ؛ ئەندازیاریا پرۆگرامان، دیزاین و سەرکردایەتیا تیمان پێکڤە دگەهینم.",
      coverTags: ["بەکالۆریۆسا CS", "پڕۆژێ نایاب", "کوردی • عربي • EN"],
      degree: {
        pill: "2022 – تەممووز 2026 • زانکۆیا دهۆکێ",
        titleLead: "بەکالۆریۆس ل",
        titleAccent: "زانستێن کۆمپیوتەری",
        subtitle: "کۆلیژا زانست · سەرکەفتنێن ئەکادیمی و بنەمایێن CS",
        bullets: [
          {
            title: "پڕۆژێ دەرچوونێ — نایاب (Excellent):",
            desc: "ئەپێ ڕێڤەبرنا سەرتراشخانان (Crown Barber)",
          },
          {
            title: "ڕاهێنانا قۆناغا دوماهیێ — گەلەک باش:",
            desc: "پەرتووکخانا زانکۆیا دهۆکێ (شوبات–گولان 2026)",
          },
          {
            title: "وانەیا دیزاینا وێبی — گەلەک باش:",
            desc: "دروستکرنا سیستەمێن وێب و ڕووکارێن مۆدێرن",
          },
          {
            title: "بنەمایێن زانستێن کۆمپیوتەری:",
            desc: "ئەلگۆریتم، داتا ستراکچەر، داتابەیس، سیستەمێ کارپێکرنێ و تۆڕ",
          },
        ],
        cardTitle: "زانکۆیا دهۆکێ",
        cardSub: "بەکالۆریۆس ل زانستێن کۆمپیوتەری",
      },
      story: {
        pill: "ناسنامە، بها و زمان",
        titleLead: "ئاڤاکرن ژ دەرڤەی",
        titleAccent: "شاشەیێ ژی",
        bio: "ل دهۆکێ ژدایکبوویمە و ل وێرێ دژیم. حەزا من ئەوە بیرۆکان بکەمە بەرهەمێن ڕاستەقینە کو خەلک ب ساناهی بکاربینن — ب تێکەلکرنا ئەندازیاریا پرۆگرامان، دیزاینا جوان و سەرکردایەتیا تیمان ژ دەستپێکێ هەتا بەلاڤکرنێ.",
        bullets: [
          {
            title: "زمان:",
            desc: "کوردی (زمانێ دایک)، ئینگلیزی (IELTS 5.0 / B1)، عەرەبی (ئاستێ کاری)",
          },
          {
            title: "بەردەستبوون:",
            desc: "کارێ ریمۆت، هایبرید و گەشتکرن ل کوردستان، عێراق و جیهانێ",
          },
        ],
        cta: "پەیوەندیێ بکە",
        cardTitle: "زانا رجب",
        cardSub: "دهۆک، هەرێما کوردستانێ",
        cardBadge: "بەردەستم",
      },
    },
    contact: {
      label: "پەیوەندی",
      title: "پێکڤە کار بکەین",
      subtitle: "پڕۆژەیەک، دەرفەتەکا کاری، یان پرسیارەک هەیە؟ ئەز بەردەستم.",
      email: "ئیمەیل",
      copyEmail: "کۆپیکرنا ئیمەیلی",
      phoneLabel: "ژمارێن تەلەفۆنێ (ڕاستەوخۆ و واتساپ)",
      secondary: "ژمارا دووێ",
      locationLabel: "ناڤونیشان",
      locationValue: "دهۆک، هەرێما کوردستانێ، عێراق",
      available: "بەردەستم بۆ کارێ ریمۆت",
      findMe: "من ل سەر تۆڕان ببینە",
      form: {
        name: "ناڤ",
        namePlaceholder: "ناڤێ تە",
        email: "ئیمەیل",
        emailPlaceholder: "your@email.com",
        subject: "بابەت",
        subjectPlaceholder: "بابەتێ تە چییە؟",
        message: "نامە",
        messagePlaceholder: "دەربارەی پڕۆژە یان کارێ خۆ بنڤیسە...",
        submit: "نامەیێ بهنێرە",
        sending: "دهێتە هنارتن...",
        successTitle: "نامە گەهشت.",
        successDesc: "د ماوێ 24 دەمژمێران دا دێ بەرسڤا تە دەم.",
        sendAnother: "نامەیەکا دی بهنێرە",
        errorMsg: "خەلەتیەک چێبوو. هیڤیدارم ڕاستەوخۆ ب ئیمەیل یان واتساپ پەیوەندیێ بکەی.",
      },
    },
    footer: {
      builtBy: "هاتیە دیزاینکرن و دروستکرن ژ لایێ",
      rights: "هەمی ماف پاراستینە",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ARABIC (العربية — RTL احترافية واضحة)
  // ═══════════════════════════════════════════════════════════════════════════
  ar: {
    nav: {
      home: "الرئيسية",
      projects: "المشاريع",
      creative: "الأعمال الإبداعية",
      experience: "الخبرات",
      skills: "المهارات",
      about: "نبذة عني",
      contact: "تواصل معي",
      hireMe: "وظّفني ←",
      scrollExplore: "مرّر للاستكشاف",
    },
    hero: {
      badge: "ملف الأعمال 2026 · بكالوريوس علوم الحاسوب",
      iAm: "أنا",
      name: "زانا رجب",
      roles: [
        "مطور تطبيقات الموبايل والويب",
        "قائد فرق وعمليات ميدانية",
        "مهندس ضمان الجودة والاختبار (QA)",
        "مصمم جرافيك ومونتاج فيديو",
      ],
      bio: "خريج علوم الحاسوب، متخصص في تطوير مواقع الويب والأنظمة وتطبيقات الموبايل، وتصميم UI/UX والجرافيك، ومونتاج الفيديو، وإدارة منصات التواصل الاجتماعي بأسلوب احترافي.",
      location: "دهوك، إقليم كردستان، العراق",
      available: "متاح لأدوار عالية التأثير",
      cardRole: "مهندس برمجيات وقائد فريق",
      scrollToProjects: "تصفح المشاريع",
    },
    projects: {
      coverEyebrow: "01 · أبرز الأعمال",
      coverLead: "أبرز",
      coverAccent: "مشاريعي",
      coverDesc:
        "تطبيقات هواتف ومنصات ويب إنتاجية صُممت وطُوّرت وفق Clean Architecture لخدمة الشركات والمستخدمين بأعلى جودة.",
      coverTags: ["Crown Barber", "Bahdinan Cars", "Time Cafe Zaxo"],
      crown: {
        subtitle: "منصة متكاملة لحجز صالونات الحلاقة وإدارة الفروع",
        bullets: [
          {
            title: "شركة ناشئة مطوّرة بالكامل:",
            desc: 'حصل على تقدير "امتياز" كمشروع تخرج وتم تطويره إلى منتج تجاري فعلي',
          },
          {
            title: "تقييم 4.9 ★:",
            desc: "متوفر مباشرة على Apple App Store و Google Play والويب",
          },
          {
            title: "صلاحيات متعددة الأدوار (RBAC):",
            desc: "العملاء، الحلاقون، أصحاب الفروع، ومديرو النظام",
          },
          {
            title: "دورة اختبار جودة شاملة (QA):",
            desc: "اختبار الوظائف، التراجع، قبول المستخدم، تعدد الأجهزة، وواجهات API",
          },
        ],
      },
      bahdinan: {
        subtitle: "سوق إلكتروني متكامل للسيارات والمعارض في العراق",
        bullets: [
          {
            title: "Clean Architecture:",
            desc: "استخدام Riverpod و GoRouter و Freezed لأداء مستقر وقابل للتوسع",
          },
          {
            title: "Cloud Functions v2:",
            desc: "أتمتة دورة حياة المركبات، التحقق عبر OTP، وإدارة اشتراكات المعارض",
          },
          {
            title: "معتمد في App Store:",
            desc: "اجتاز بنجاح مراجعة Apple App Store الرسمية للإصدار الإنتاجي",
          },
          {
            title: "توجيه مباشر للمعارض:",
            desc: "محرك تحويل فوري بين USD/IQD وتواصل مباشر عبر واتساب",
          },
        ],
      },
      timeCafe: {
        subtitle: "قائمة رقمية ذكية عبر QR ولوحة تحكم فورية",
        bullets: [
          {
            title: "تسليم متكامل للعميل:",
            desc: "بناء البنية البرمجية وتصميم ستاندات QR المادية للطاولات",
          },
          {
            title: "تطبيق ويب لقائمة QR:",
            desc: "تصفح وطلب سريع ومهيأ للهواتف للضيوف",
          },
          {
            title: "لوحة تحكم فورية:",
            desc: "إدارة آمنة للأسعار وتوفر الأصناف وطلبات المطبخ",
          },
          {
            title: "تشغيل فعلي على أرض الواقع:",
            desc: "يعمل حالياً بشكل مباشر في مدينة زاخو، كردستان",
          },
        ],
      },
    },
    creative: {
      coverEyebrow: "02 · الاستوديو الإبداعي",
      coverLead: "أعمالي",
      coverAccent: "الإبداعية",
      coverDesc:
        "إعلانات فيديو تجارية بدقة 4K، حملات سوشيال ميديا، تصميم واجهات UI/UX لتطبيقات الآيفون، وهويات بصرية متكاملة باستخدام After Effects و Photoshop و Figma.",
      coverTags: ["فيديو 4K و AI", "27+ تصميم حملات", "واجهات الآيفون UI/UX"],
      video: {
        pill: "التخصص 01 • الفيديو والموشن",
        titleLead: "الموشن و",
        titleAccent: "مونتاج الفيديو",
        bullets: [
          {
            title: "إنتاج تجاري بدقة 4K:",
            desc: "إعلانات متعددة المشاهد لعلامة Crown Barber وغيرها",
          },
          {
            title: "إخراج فيديو بالذكاء الاصطناعي:",
            desc: "إعلان سينمائي بالذكاء الاصطناعي لصالح Bahdinan Cars",
          },
          {
            title: "تحريك الواجهات والصوت:",
            desc: "عروض تفاعلية لتجربة المستخدم وهندسة صوتية مخصصة",
          },
        ],
        cta: "شاهد جميع الـ 7 مقاطع",
        prev: "السابق",
        next: "التالي",
        prevFull: "السابق",
        reelsLabel: "مقاطع",
      },
      graphic: {
        pill: "التخصص 02 • التصميم الجرافيكي",
        titleLead: "التصميم الجرافيكي و",
        titleAccent: "حملات السوشيال",
        bullets: [
          {
            title: "حملات الكاروسيل:",
            desc: "27 شريحة تسويقية بمقاس 4:5 مصممة عبر Photoshop و AI",
          },
          {
            title: "ستاندات QR الأكريليك:",
            desc: "تصاميم داكنة وفاتحة مطبوعة ومستخدمة فعلياً على الطاولات",
          },
          {
            title: "أنظمة الهوية البصرية:",
            desc: "تصميم خطوط وشعارات متجهية باللغتين الكردية والإنجليزية",
          },
        ],
        cta: "استكشف الـ 27 شريحة",
        prev: "السابق",
        next: "التالي",
      },
      uiux: {
        pill: "التخصص 03 • أنظمة UI/UX",
        titleLead: "واجهات المستخدم و",
        titleAccent: "أنظمة التصميم",
        bullets: [
          {
            title: 'منصة عرض 13 بوصة لـ Bahdinan:',
            desc: "واجهة مزدوجة لمعارض السيارات مع دعم كامل للغة الكردية RTL",
          },
          {
            title: "محطة Crown Barber:",
            desc: "واجهة iPad لإدارة طوابير الحلاقة ومواعيد الكراسي المتعددة",
          },
          {
            title: "مكتبة مكونات Figma:",
            desc: "أنظمة تصميم متجاوبة بتقنية Auto-Layout مختبرة في الإنتاج",
          },
        ],
        cta: "استكشف جميع الـ 11 شاشة",
        prev: "السابق",
        next: "التالي",
      },
    },
    experience: {
      coverEyebrow: "03 · الخبرة والقيادة",
      coverLead: "مسيرتي و",
      coverAccent: "خبراتي",
      coverDesc:
        "قيادة فرق ميدانية على مستوى المحافظة، إدارة أرشيف وبيانات الجامعة، وتنفيذ مشاريع التقنية والتصميم في دهوك وكردستان.",
      coverTags: ["قيادة الفريق الميداني", "الأرشيف الجامعي", "وكالة ViraStack"],
      runaki: {
        pill: "أيار 2026 — أيلول 2026 • شركة High Performance",
        titleLead: "قائد فريق —",
        titleAccent: "KYC والعمليات الميدانية",
        subtitle: "مشروع روناكي · سرسنك، محافظة دهوك (كهرباء إقليم كردستان)",
        liveGps: "تتبع GPS مباشر",
        metrics: [
          { value: "11", label: "أعضاء الفريق" },
          { value: "817 كم²", label: "نطاق التغطية" },
          { value: "18,002", label: "زيارة ميدانية" },
          { value: "5,755", label: "تسجيل KYC مكتمل" },
        ],
        bullets: [
          {
            title: "التتبع المباشر وتخطيط المسارات:",
            desc: "مراقبة المواقع الحية لجميع الـ 11 موظفاً وتخطيط المناطق اليومية عبر My Maps و Google Maps و Google Earth",
          },
          {
            title: "تحليل البيانات عبر Excel و Sheets:",
            desc: "توحيد التقارير الميدانية اليومية وتوزيع 10,019 منشوراً ومتابعة إنجاز المرحلتين",
          },
        ],
        cardTitle: "مشروع روناكي",
        cardSub: "شركة High Performance",
        cardBadge: "11 موظفاً",
      },
      library: {
        pill: "شباط 2026 — أيار 2026 • جامعة دهوك",
        titleLead: "تدريب التخرج —",
        titleAccent: "المكتبة المركزية",
        subtitle: "مكتبة جامعة دهوك · أنظمة الفهرسة والبيانات الببليوغرافية",
        bullets: [
          {
            title: "إدخال وتدقيق البيانات:",
            desc: "إدخال والتحقق من عناوين الكتب والمؤلفين والتصنيفات ومواقع الرفوف في النظام",
          },
          {
            title: "البحث المدعوم بالذكاء الاصطناعي:",
            desc: "استخدام الأدوات الرقمية والذكاء الاصطناعي لاستكمال البيانات الببليوغرافية المفقودة",
          },
          {
            title: "التقييم الأكاديمي:",
            desc: 'إتمام تدريب السنة النهائية بنجاح بتقدير "جيد جداً" (Very Good)',
          },
        ],
        cardTitle: "جامعة دهوك",
        cardSub: "متدرب المكتبة المركزية",
        cardBadge: "جيد جداً",
      },
      freelance: {
        pill: "2021 — الحاضر • عن بُعد وفي دهوك",
        titleLead: "العمل الحر و",
        titleAccent: "وكالة ViraStack",
        subtitle: "تطوير الويب المتكامل، أنظمة UI/UX والفيديو التجاري",
        bullets: [
          {
            title: "تطوير تطبيقات الويب:",
            desc: "بناء وإطلاق قائمة QR لـ Time Cafe Zaxo ولوحة التحكم الفورية ومواقع مخصصة (2021–الحاضر)",
          },
          {
            title: "تصميم UI/UX والهوية:",
            desc: "تصميم واجهات التطبيقات ونماذج Figma ومرئيات App Store (2024–الحاضر)",
          },
          {
            title: "الفيديو التجاري والموشن:",
            desc: "مونتاج إعلانات ترويجية لمعارض السيارات وشركات العقارات",
          },
        ],
      },
    },
    skills: {
      coverEyebrow: "04 · المهارات والتقنيات",
      coverLead: "مهاراتي و",
      coverAccent: "تقنياتي",
      coverDesc:
        "أطر عمل الهواتف والويب، الأنظمة السحابية، استوديوهات التصميم والذكاء الاصطناعي، وأدوات إدارة العمليات الميدانية.",
      coverTags: ["Flutter و Next.js", "Firebase والسحابة", "Adobe و Figma"],
      stack1Pill: "القسم 01 • هندسة البرمجيات",
      stack1Lead: "تطبيقات الموبايل، الويب و",
      stack1Accent: "السحابة",
      stack2Pill: "القسم 02 • الإبداع والعمليات الميدانية",
      stack2Lead: "التصميم، فيديو AI و",
      stack2Accent: "العمليات",
      categories: {
        "Mobile & App Release": "الموبايل والنشر على المتاجر",
        "Web, Cloud & Backend": "الويب، السحابة والخوادم",
        "Creative, UI/UX & AI Video": "التصميم، UI/UX وفيديو AI",
        "QA, Security & Field Ops": "ضمان الجودة، الأمان والعمليات الميدانية",
      } as Record<string, string>,
    },
    about: {
      coverEyebrow: "05 · النبذة والتعليم",
      coverLead: "نبذة",
      coverAccent: "عني",
      coverDesc:
        "خريج علوم الحاسوب من جامعة دهوك؛ أجمع بين هندسة البرمجيات والإنتاج الإبداعي وقيادة العمليات الميدانية.",
      coverTags: ["بكالوريوس CS", "مشروع تخرج بامتياز", "ثلاث لغات"],
      degree: {
        pill: "2022 – تموز 2026 • جامعة دهوك",
        titleLead: "بكالوريوس في",
        titleAccent: "علوم الحاسوب",
        subtitle: "كلية العلوم · التقديرات الأكاديمية وأساسيات علوم الحاسوب",
        bullets: [
          {
            title: "مشروع التخرج — امتياز:",
            desc: "تطبيق إدارة صالونات الحلاقة (Crown Barber)",
          },
          {
            title: "تدريب التخرج — جيد جداً:",
            desc: "مكتبة جامعة دهوك (شباط–أيار 2026)",
          },
          {
            title: "مادة تصميم الويب — جيد جداً:",
            desc: "تطوير أنظمة ويب متجاوبة وواجهات مستخدم حديثة",
          },
          {
            title: "أساسيات علوم الحاسوب:",
            desc: "الخوارزميات، هياكل البيانات، قواعد البيانات، أنظمة التشغيل والشبكات",
          },
        ],
        cardTitle: "جامعة دهوك",
        cardSub: "بكالوريوس علوم الحاسوب",
      },
      story: {
        pill: "الهوية، القيم واللغات",
        titleLead: "البناء خارج",
        titleAccent: "حدود الشاشة",
        bio: "ولدت وأقيم في دهوك، وشغفي هو تحويل الأفكار إلى منتجات رقمية حقيقية يستمتع الناس باستخدامها — من خلال الجمع بين هندسة البرمجيات الدقيقة، التصميم الإبداعي، والقيادة الميدانية من الفكرة حتى الإطلاق.",
        bullets: [
          {
            title: "اللغات:",
            desc: "الكردية (اللغة الأم)، الإنجليزية (IELTS 5.0 / B1)، العربية (إجادة مهنية)",
          },
          {
            title: "التفرغ والعمل:",
            desc: "متاح للعمل عن بُعد أو الهجين أو الانتقال في كردستان والعراق وعالمياً",
          },
        ],
        cta: "تواصل معي",
        cardTitle: "زانا رجب",
        cardSub: "دهوك، إقليم كردستان",
        cardBadge: "متاح",
      },
    },
    contact: {
      label: "تواصل معي",
      title: "لنعمل معاً",
      subtitle: "هل لديك مشروع أو فرصة عمل أو استفسار؟ يسعدني سماعك.",
      email: "البريد الإلكتروني",
      copyEmail: "نسخ البريد",
      phoneLabel: "أرقام الهاتف (مباشر وواتساب)",
      secondary: "الرقم الثانوي",
      locationLabel: "الموقع",
      locationValue: "دهوك، إقليم كردستان، العراق",
      available: "متاح للعمل عن بُعد (Remote)",
      findMe: "تابعني على المنصات",
      form: {
        name: "الاسم",
        namePlaceholder: "اسمك الكريم",
        email: "البريد الإلكتروني",
        emailPlaceholder: "your@email.com",
        subject: "الموضوع",
        subjectPlaceholder: "عن ماذا تود التحدث؟",
        message: "الرسالة",
        messagePlaceholder: "أخبرني عن مشروعك أو الوظيفة...",
        submit: "إرسال الرسالة",
        sending: "جارٍ الإرسال...",
        successTitle: "تم استلام رسالتك.",
        successDesc: "سأرد عليك خلال 24 ساعة.",
        sendAnother: "إرسال رسالة أخرى",
        errorMsg: "حدث خطأ ما. يرجى مراسلتي مباشرة عبر البريد أو واتساب.",
      },
    },
    footer: {
      builtBy: "تم التصميم والبرمجة بواسطة",
      rights: "جميع الحقوق محفوظة",
    },
  },
};

export type TranslationDict = typeof translations.en;
