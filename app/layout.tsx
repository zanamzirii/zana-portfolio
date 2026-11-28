import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, Noto_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

// ─── Fonts ────────────────────────────────────────────────────────────────────

const spaceGrotesk = Space_Grotesk({
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display:  "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight:  ["400"],
  style:   ["normal", "italic"],
  variable: "--font-serif",
  display:  "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets:  ["arabic"],
  weight:   ["300", "400", "500", "600", "700", "800"],
  variable: "--font-arabic",
  display:  "swap",
});

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://zanarajab.vercel.app"),
  title: "Zana Rajab Abdulrahman — Mobile App Developer & Team Leader",
  description:
    "Computer Science graduate from Duhok, Iraq. Mobile App Developer, Team Leader, QA & Testing Engineer, and Graphic Designer & Video Editor. Shipped Crown Barber and Bahdinan Cars.",
  keywords: [
    "Zana Rajab Abdulrahman",
    "Flutter developer",
    "mobile app developer Kurdistan",
    "Firebase developer Iraq",
    "Crown Barber app",
    "Bahdinan Cars app",
    "remote Flutter developer",
    "QA engineer Kurdistan",
    "UI/UX designer Iraq",
  ],
  authors: [{ name: "Zana Rajab Abdulrahman" }],
  openGraph: {
    type:      "website",
    locale:    "en_US",
    url:       "https://zanarajab.vercel.app",
    siteName:  "Zana Rajab Abdulrahman",
    title:     "Zana Rajab Abdulrahman — Mobile App Developer & Team Leader",
    description:
      "Mobile App Developer, Team Leader, QA & Testing, Graphic Design & Video Editing from Kurdistan, Iraq.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Zana Rajab Abdulrahman Portfolio" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Zana Rajab Abdulrahman — Mobile App Developer & Team Leader",
    description: "Mobile App Developer, Team Leader, QA & Testing, Graphic Design & Video Editing from Kurdistan, Iraq.",
    images:      ["/og-image.png"],
  },
  robots: {
    index:  true,
    follow: true,
  },
};

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@type":    "Person",
  name:       "Zana Rajab Abdulrahman",
  jobTitle:   "Mobile App Developer | Team Leader | QA & Testing",
  description:
    "Mobile app developer, team leader, QA engineer, and creative director from Kurdistan, Iraq.",
  email:     "zanarajababdulrahman@gmail.com",
  telephone: "+9647502144923",
  address: {
    "@type":          "PostalAddress",
    addressLocality:  "Duhok",
    addressRegion:    "Kurdistan Region",
    addressCountry:   "IQ",
  },
  url: "https://zanarajab.vercel.app",
  sameAs: [
    "https://github.com/zanamzirii",
    "https://linkedin.com/in/zanarajab",
  ],
};

// ─── Root Layout ─────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`light ${spaceGrotesk.variable} ${instrumentSerif.variable} ${notoSansArabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background font-sans text-textPrimary antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScrollProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <Analytics />
            </SmoothScrollProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
