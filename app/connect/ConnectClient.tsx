"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";

const CHANNELS = [
  {
    index: "01",
    label: "GitHub",
    handle: "@supratim1609",
    href: "https://github.com/supratim1609",
    external: true,
  },
  {
    index: "02",
    label: "LinkedIn",
    handle: "in/supratimdhara",
    href: "https://www.linkedin.com/in/supratimdhara/",
    external: true,
  },
  {
    index: "03",
    label: "X (Twitter)",
    handle: "@supratimtwt",
    href: "https://x.com/supratimtwt",
    external: true,
  },
  {
    index: "04",
    label: "Instagram",
    handle: "@still_dhara",
    href: "https://www.instagram.com/still_dhara/",
    external: true,
  },
  {
    index: "05",
    label: "Writing",
    handle: "/blog",
    href: "/blog",
    external: false,
  },
];

const CHANNEL_LOGOS: Record<string, React.ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  "X (Twitter)": (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  Writing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
};

export default function ConnectClient() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("supratimdhara0@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <main className="min-h-[92dvh] bg-[#0C0C0D] text-[#F2EFE9] pt-10 pb-24 px-5 sm:px-8 lg:px-12 flex flex-col justify-between">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1 pr-28 sm:pr-0 pb-6 border-b border-[rgba(242,239,233,0.12)] font-mono text-[11px] uppercase tracking-widest text-[#8E8C86]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#F2EFE9] transition-colors"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>SUPRATIM®</span>
          </Link>
          <span>KOLKATA, INDIA</span>
          <span className="hidden sm:inline text-[#EE4B3E]">OPEN TO CONVERSATIONS</span>
        </div>

        {/* Mobile-first: Social channels as the main focus */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="sm:hidden pt-8 pb-10 border-b border-[rgba(242,239,233,0.12)]"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#D92B1E] mb-2">
            Connect · Direct Line
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.03em] leading-[1.02] text-[#F2EFE9] mb-6">
            Find me{" "}
            <em className="font-serif italic font-normal text-[#D92B1E]">
              everywhere.
            </em>
          </h1>

          {/* 2-column tactile logo grid */}
          <div className="grid grid-cols-2 gap-3">
            {CHANNELS.map((ch, idx) => {
              const isLastFull = idx === CHANNELS.length - 1 && CHANNELS.length % 2 === 1;
              const card = (
                <div
                  className={`group flex flex-col justify-between p-4 bg-[#141416] border border-[rgba(242,239,233,0.14)] active:border-[#D92B1E] hover:border-[rgba(242,239,233,0.28)] transition-colors ${
                    isLastFull ? "flex-row items-center min-h-[72px]" : "min-h-[124px]"
                  }`}
                >
                  <div className={`flex items-center justify-between w-full ${isLastFull ? "gap-3" : "mb-5"}`}>
                    <div className="flex items-center gap-2.5 text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
                      {CHANNEL_LOGOS[ch.label]}
                      {isLastFull && (
                        <span className="text-lg font-serif text-[#F2EFE9]">
                          {ch.label}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8E8C86]">
                      <span className="text-[#D92B1E]">{ch.index}</span>
                      <ArrowUpRight size={13} />
                    </div>
                  </div>
                  {!isLastFull && (
                    <div>
                      <div className="text-lg font-serif text-[#F2EFE9] leading-tight">
                        {ch.label}
                      </div>
                      <div className="font-mono text-[11px] text-[#8E8C86] mt-0.5 truncate">
                        {ch.handle}
                      </div>
                    </div>
                  )}
                </div>
              );

              const wrapperClass = isLastFull ? "col-span-2 block" : "block";

              return ch.external ? (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={wrapperClass}
                >
                  {card}
                </a>
              ) : (
                <Link key={ch.label} href={ch.href} className={wrapperClass}>
                  {card}
                </Link>
              );
            })}
          </div>

          {/* Direct Email Action */}
          <div className="mt-6 pt-6 border-t border-[rgba(242,239,233,0.12)] flex flex-col gap-3">
            <a
              href="mailto:supratimdhara0@gmail.com"
              className="group inline-flex items-baseline justify-between text-xl font-serif text-[#F2EFE9] border-b border-[rgba(242,239,233,0.25)] pb-2 hover:border-[#D92B1E] hover:text-[#D92B1E] transition-colors"
            >
              <span>supratimdhara0@gmail.com</span>
              <ArrowUpRight size={18} className="shrink-0" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 border border-[rgba(242,239,233,0.2)] bg-[#141416] px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#F2EFE9] active:border-[#D92B1E] transition-colors w-full cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#D92B1E]" />
                  <span className="text-[#D92B1E]">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Desktop: Monumental Typographic Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:block py-24 border-b border-[rgba(242,239,233,0.12)]"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-6">
            Connect · Direct Line
          </p>

          <h1 className="text-[11vw] sm:text-[7.5vw] lg:text-[6.2vw] font-medium tracking-[-0.035em] leading-[0.94] text-[#F2EFE9] max-w-5xl">
            GOOD THINGS
            <br />
            START WITH A
            <br />
            <em className="font-serif italic font-normal text-[#D92B1E]">
              CONVERSATION.
            </em>
          </h1>

          {/* Prominent Interactive Email Element */}
          <div className="mt-14 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a
              href="mailto:supratimdhara0@gmail.com"
              data-cursor="MAIL"
              className="group inline-flex items-baseline gap-3 text-2xl sm:text-4xl font-serif text-[#F2EFE9] border-b border-[rgba(242,239,233,0.28)] pb-2 hover:border-[#D92B1E] hover:text-[#D92B1E] transition-colors w-fit"
            >
              <span>supratimdhara0@gmail.com</span>
              <ArrowUpRight size={22} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 border border-[rgba(242,239,233,0.2)] bg-[#141416] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors w-fit cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#D92B1E]" />
                  <span className="text-[#D92B1E]">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Availability & Channel Directory */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8E8C86]">
              Availability
            </p>
            <p className="text-base sm:text-lg text-[#F2EFE9] leading-relaxed max-w-md">
              Yes, I&apos;m still single. No, my servers aren&apos;t the only thing running hot. DMs are open.
            </p>
            <p className="font-mono text-xs text-[#8E8C86]">
              Based in Kolkata, India.
            </p>
          </div>

          {/* Desktop: editorial directory list */}
          <div className="hidden sm:block lg:col-span-7 border-t border-[rgba(242,239,233,0.12)]">
            {CHANNELS.map((ch) => {
              const row = (
                <div className="group flex items-baseline justify-between py-4 px-2 border-b border-[rgba(242,239,233,0.12)] hover:bg-[#141416] transition-colors">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-[#D92B1E]">{ch.index}</span>
                    <span className="text-lg sm:text-xl font-serif text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
                      {ch.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#8E8C86] group-hover:text-[#F2EFE9] transition-colors">
                    <span>{ch.handle}</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              );

              return ch.external ? (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {row}
                </a>
              ) : (
                <Link key={ch.label} href={ch.href} className="block">
                  {row}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
