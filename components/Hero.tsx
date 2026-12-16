"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const shiftLeft = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const shiftRight = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-dvh pt-12 pb-10 px-6 sm:px-10 lg:px-16 flex flex-col justify-between border-b border-[rgba(242,239,233,0.12)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px circle at 50% 42%, rgba(242,239,233,0.035), transparent 65%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[1440px]"
      >
        <span className="text-xl sm:text-2xl font-serif tracking-tight text-[#F2EFE9]">
          Supratim Dhara<span className="text-[#EE4B3E]">.</span>
        </span>
      </motion.div>

      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative mx-auto w-full max-w-[1440px] my-auto py-12 sm:py-16"
      >
        <h1 className="text-[11vw] sm:text-[7.6vw] lg:text-[6.4vw] font-bold tracking-[-0.045em] leading-[0.9] text-[#F2EFE9]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              style={{ x: shiftLeft }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              I BUILD THINGS THAT WORK.
            </motion.span>
          </span>

          <span className="block overflow-hidden pb-2 mt-2 sm:mt-3">
            <motion.span
              style={{ x: shiftRight }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              AND SOMETIMES, THINGS THAT{" "}
              <em className="font-serif italic font-normal text-[#EE4B3E] pr-1">
                SHOULDN&apos;T
              </em>{" "}
              BE POSSIBLE.
            </motion.span>
          </span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[1440px] pt-6 border-t border-[rgba(242,239,233,0.12)] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#8E8C86]"
      >
        <span>Software Engineer · Systems Builder · Technical Founder</span>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="#work"
            className="inline-flex items-center min-h-[44px] px-1 text-[#F2EFE9] hover:text-[#EE4B3E] transition-colors"
          >
            Work
          </Link>
          <Link
            href="/connect"
            className="inline-flex items-center min-h-[44px] px-1 text-[#F2EFE9] hover:text-[#EE4B3E] transition-colors"
          >
            Connect
          </Link>
          <Link
            href="#experience"
            className="inline-flex items-center min-h-[44px] px-1 text-[#EE4B3E] hover:text-[#F2EFE9] transition-colors uppercase tracking-widest"
          >
            ↓ 01
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
