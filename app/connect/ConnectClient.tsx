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
    handle: "@stilldhara",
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
        <div className="flex flex-wrap items-center justify-start gap-5 pb-6 border-b border-[rgba(242,239,233,0.12)] font-mono text-[11px] uppercase tracking-widest text-[#8E8C86]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#F2EFE9] transition-colors"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>SUPRATIM®</span>
          </Link>
          <span>KOLKATA, INDIA</span>
          <span className="text-[#EE4B3E]">OPEN TO CONVERSATIONS</span>
        </div>

        {/* Monumental Typographic Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 sm:py-24 border-b border-[rgba(242,239,233,0.12)]"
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
              Available for interesting engineering opportunities, systems architecture, and
              technical collaborations globally.
            </p>
            <p className="font-mono text-xs text-[#8E8C86]">
              Based in Kolkata, India.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[rgba(242,239,233,0.12)]">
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
