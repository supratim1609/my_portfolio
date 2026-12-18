"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = [
  {
    id: "home",
    index: "00",
    name: "Opening",
    href: "/#home",
    preview: "Independent engineering practice · Kolkata, India.",
  },
  {
    id: "experience",
    index: "01",
    name: "Experience",
    href: "/#experience",
    preview: "BechoHub (Current) · Calverts Digital Technologies · PegMan.",
  },
  {
    id: "work",
    index: "02",
    name: "Selected Work",
    href: "/#work",
    preview: "FlockML · Rivet · Production QR Infrastructure · bloc_event_debouncer.",
  },
  {
    id: "numbers",
    index: "03",
    name: "The Numbers",
    href: "/#numbers",
    preview: "55,000+ registrations · 35,786 req/s · 43/43 tests · 200,000+ passes.",
  },
  {
    id: "journal",
    index: "04",
    name: "Writing",
    href: "/blog",
    preview: "Technical essays on runtimes, Dart performance, and production systems.",
  },
  {
    id: "about",
    index: "05",
    name: "About & Talks",
    href: "/#about",
    preview: "FlutterCon India 2026 · DevFest Ahlen · 50+ talks & judging.",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const isStandaloneRoute = pathname.startsWith("/flock-ml");

  useEffect(() => {
    if (
      pathname.startsWith("/blog") ||
      pathname.startsWith("/work") ||
      pathname === "/connect" ||
      pathname === "/resume"
    ) {
      return;
    }

    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const resolvedActiveId = pathname.startsWith("/blog")
    ? "journal"
    : pathname.startsWith("/work")
    ? "work"
    : pathname === "/connect" || pathname === "/resume"
    ? ""
    : activeId;

  const activeSection =
    SECTIONS.find((s) => s.id === resolvedActiveId) || {
      id: "other",
      index: "—",
      name:
        pathname === "/connect"
          ? "Connect"
          : pathname === "/resume"
          ? "Resume"
          : "Practice",
      preview: "Supratim Dhara · Kolkata, India.",
    };

  if (isStandaloneRoute) return null;

  return (
    <>
      <div className="no-print fixed top-5 right-5 sm:right-8 lg:right-12 z-50">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="editorial-directory"
          className="group flex items-center gap-3 min-h-[44px] border border-[rgba(242,239,233,0.2)] bg-[#0C0C0D]/90 backdrop-blur-sm px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-[#F2EFE9] hover:border-[#EE4B3E] transition-colors"
        >
          {!isOpen ? (
            <>
              <span className="hidden sm:inline text-[#8E8C86]">
                <span className="text-[#EE4B3E] mr-1">{activeSection.index}</span>
                {activeSection.name}
              </span>
              <span className="hidden sm:inline text-white/20">/</span>
              <span className="group-hover:text-[#EE4B3E] transition-colors">Index</span>
            </>
          ) : (
            <span className="text-[#EE4B3E]">Close [ESC]</span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="editorial-directory"
            role="dialog"
            aria-modal="true"
            aria-label="Site directory"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="no-print fixed inset-0 z-40 bg-[#0C0C0D]/98 backdrop-blur-md px-6 sm:px-10 lg:px-16 pt-10 pb-20 flex flex-col justify-between overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-[1440px] flex items-center justify-start gap-6 pb-4 border-b border-[rgba(242,239,233,0.12)] font-mono text-[11px] uppercase tracking-widest text-[#8E8C86]">
              <span>SUPRATIM® — DIRECTORY</span>
              <span className="hidden sm:inline">KOLKATA, INDIA</span>
            </div>

            <nav
              aria-label="Site directory"
              onMouseLeave={() => setHoveredId(null)}
              className="mx-auto w-full max-w-[1440px] my-auto py-6 divide-y divide-[rgba(242,239,233,0.1)] border-y border-[rgba(242,239,233,0.1)]"
            >
              {SECTIONS.map((item) => {
                const dimmed = hoveredId !== null && hoveredId !== item.id;
                if (isStandaloneRoute) return null;

  return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onClick={() => setIsOpen(false)}
                    className={`group flex items-baseline gap-6 sm:gap-10 py-3.5 sm:py-4 transition-opacity duration-200 ${
                      dimmed ? "opacity-25" : "opacity-100"
                    }`}
                  >
                    <span className="font-mono text-xs text-[#8E8C86] group-hover:text-[#EE4B3E] transition-colors w-6">
                      {item.index}
                    </span>
                    <span className="text-3xl sm:text-5xl font-serif text-[#F2EFE9] group-hover:italic group-hover:text-[#EE4B3E] transition-all">
                      {item.name}
                    </span>
                  </Link>
                );
              })}

              <Link
                href="/flock-ml"
                onMouseEnter={() => setHoveredId("flockml")}
                onClick={() => setIsOpen(false)}
                className={`group flex items-baseline gap-6 sm:gap-10 py-3.5 sm:py-4 transition-opacity duration-200 ${
                  hoveredId !== null && hoveredId !== "flockml" ? "opacity-25" : "opacity-100"
                }`}
              >
                <span className="font-mono text-xs text-[#8E8C86] group-hover:text-[#EE4B3E] transition-colors w-6">
                  06
                </span>
                <span className="text-3xl sm:text-5xl font-serif text-[#F2EFE9] group-hover:italic group-hover:text-[#EE4B3E] transition-all">
                  FlockML
                </span>
              </Link>

              <Link
                href="/connect"
                onMouseEnter={() => setHoveredId("connect")}
                onClick={() => setIsOpen(false)}
                className={`group flex items-baseline gap-6 sm:gap-10 py-3.5 sm:py-4 transition-opacity duration-200 ${
                  hoveredId !== null && hoveredId !== "connect" ? "opacity-25" : "opacity-100"
                }`}
              >
                <span className="font-mono text-xs text-[#EE4B3E] w-6">
                  07
                </span>
                <span className="text-3xl sm:text-5xl font-serif text-[#EE4B3E] group-hover:italic transition-all">
                  Connect
                </span>
              </Link>
            </nav>

            <div className="mx-auto w-full max-w-[1440px] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#8E8C86]">
              <span>© {new Date().getFullYear()} SUPRATIM DHARA</span>
              <div className="flex items-center gap-6">
                <a
                  href="https://github.com/supratim1609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F2EFE9] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/supratimdhara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F2EFE9] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com/supratimtwt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F2EFE9] transition-colors"
                >
                  X
                </a>
                <a
                  href="https://www.instagram.com/still_dhara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] hover:text-[#F2EFE9] transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
