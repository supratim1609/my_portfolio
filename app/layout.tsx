import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from '@/components/Navbar';
import Footer from '@/components/Footer';
import MotionProvider from '@/components/MotionProvider';
import EditorialCursor from '@/components/EditorialCursor';
import Preloader from '@/components/Preloader';

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#0C0C0D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://supratimdev.qzz.io"),
  alternates: {
    canonical: "https://supratimdev.qzz.io",
    types: {
      "application/rss+xml": "https://supratimdev.qzz.io/feed.xml",
    },
  },
  title: {
    default: "Supratim",
    template: "%s — Supratim"
  },
  description: "Supratim Dhara — Software engineer, systems builder, and technical founder in Kolkata. Distributed AI inference, Dart backend infrastructure, Flutter systems, and production engineering.",
  keywords: [
    "Supratim Dhara",
    "Software Engineer",
    "Systems Builder",
    "Distributed Systems",
    "FlockML",
    "Rivet Framework",
    "Flutter",
    "Dart",
    "AI Infrastructure",
    "Kolkata"
  ],
  authors: [{ name: "Supratim Dhara", url: "https://supratimdev.qzz.io" }],
  creator: "Supratim Dhara",
  publisher: "Supratim Dhara",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "SUPRATIM® — An Independent Engineering Practice",
    description: "I build things that work. And sometimes, things that shouldn't be possible.",
    url: "https://supratimdev.qzz.io",
    siteName: "SUPRATIM®",
    images: [
      {
        url: "https://supratimdev.qzz.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "SUPRATIM® — An Independent Engineering Practice",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SUPRATIM® — Supratim Dhara",
    description: "I build things that work. And sometimes, things that shouldn't be possible.",
    creator: "@supratimtwt",
    images: ["https://supratimdev.qzz.io/og-image.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://supratimdev.qzz.io/#person",
        "name": "Supratim Dhara",
        "alternateName": ["Supratim", "SUPRATIM®"],
        "jobTitle": "Software Engineer, Systems Builder & Technical Founder",
        "url": "https://supratimdev.qzz.io",
        "email": "mailto:supratimdhara0@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Kolkata",
          "addressRegion": "West Bengal",
          "addressCountry": "IN"
        },
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "University of Engineering & Management (UEM), Kolkata"
        },
        "worksFor": {
          "@type": "Organization",
          "name": "BechoHub"
        },
        "sameAs": [
          "https://www.linkedin.com/in/supratimdhara/",
          "https://x.com/supratimtwt",
          "https://github.com/supratim1609",
          "https://www.instagram.com/still_dhara/",
          "https://medium.com/@supratimdhara0"
        ],
        "knowsAbout": [
          "Distributed Systems",
          "Flutter",
          "Dart",
          "AI Inference Infrastructure",
          "FlockML",
          "Rivet Framework",
          "bloc_event_debouncer",
          "Rust",
          "WebAssembly",
          "Backend Engineering",
          "Production QR Verification Infrastructure"
        ],
        "description": "Supratim Dhara is a software engineer, systems builder, and technical founder from Kolkata, India. Creator of FlockML, Rivet, and bloc_event_debouncer, and speaker at FlutterCon India 2026."
      },
      {
        "@type": "WebSite",
        "@id": "https://supratimdev.qzz.io/#website",
        "url": "https://supratimdev.qzz.io",
        "name": "Supratim Dhara",
        "publisher": { "@id": "https://supratimdev.qzz.io/#person" }
      },
      {
        "@type": "ProfilePage",
        "@id": "https://supratimdev.qzz.io/#profilepage",
        "url": "https://supratimdev.qzz.io",
        "name": "Supratim Dhara — Software Engineer, Systems Builder & Technical Founder",
        "mainEntity": { "@id": "https://supratimdev.qzz.io/#person" }
      }
    ]
  };

  return (
    <html lang="en" className="dark">
      <body
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#0C0C0D] text-[#F2EFE9] selection:bg-[#D92B1E] selection:text-[#F2EFE9] overflow-x-hidden`}
      >
        <MotionProvider>
          <Preloader />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <EditorialCursor />
          <SmoothScroll />
          <Navbar />
          <div>
            {children}
            <Footer />
          </div>
        </MotionProvider>
        <GoogleAnalytics gaId="G-VCR0CSHJD6" />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
