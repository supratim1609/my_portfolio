"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/flock-ml")) return null;

  return (
    <footer className="no-print bg-[#0C0C0D] text-[#F2EFE9] pt-24 pb-24 lg:pb-12 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="pb-16 border-b border-[rgba(242,239,233,0.12)]">
          <p className="font-mono text-xs uppercase tracking-widest text-[#EE4B3E] mb-6">
            06 / Connect
          </p>

          <Link href="/connect" data-cursor="OPEN" className="group block">
            <h2 className="text-[8.5vw] sm:text-[6vw] font-medium tracking-[-0.03em] leading-[0.95] text-[#F2EFE9] group-hover:text-[#EE4B3E] transition-colors">
              GOOD THINGS START WITH A{" "}
              <em className="font-serif italic font-normal">CONVERSATION.</em>
            </h2>
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:supratimdhara0@gmail.com"
              className="border border-[#F2EFE9] bg-[#F2EFE9] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0C0C0D] hover:bg-[#EE4B3E] hover:border-[#EE4B3E] hover:text-[#F2EFE9] transition-colors"
            >
              supratimdhara0@gmail.com
            </a>

            <Link
              href="/connect"
              className="border border-[rgba(242,239,233,0.24)] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors"
            >
              Open Connect Page
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[#8E8C86]">
          <span>© {new Date().getFullYear()} SUPRATIM DHARA · KOLKATA, INDIA</span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/supratim1609"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F2EFE9] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} />
            </a>
            <a
              href="https://www.linkedin.com/in/supratimdhara/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F2EFE9] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>
            <a
              href="https://x.com/supratimtwt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F2EFE9] transition-colors"
            >
              <span>X</span>
              <ArrowUpRight size={12} />
            </a>
            <a
              href="https://www.instagram.com/still_dhara/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F2EFE9] transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight size={12} />
            </a>
            <Link href="/blog" className="hover:text-[#F2EFE9] transition-colors">
              Writing
            </Link>
            <Link href="/feed.xml" className="hover:text-[#F2EFE9] transition-colors">
              RSS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
