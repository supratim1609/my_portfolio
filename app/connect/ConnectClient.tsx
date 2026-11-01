"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Mail, BookOpen } from "lucide-react";

// Crisp inline SVGs for brand logos
function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.699-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"
      />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TwitterIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

const LINKS = [
  {
    title: "GitHub",
    subtitle: "@supratim1609",
    url: "https://github.com/supratim1609",
    isExternal: true,
    icon: <GitHubIcon className="w-4 h-4 text-white" />,
  },
  {
    title: "Instagram",
    subtitle: "@dhara_apk",
    url: "https://instagram.com/dhara_apk",
    isExternal: true,
    icon: <InstagramIcon className="w-4 h-4 text-[#E1306C]" />,
  },
  {
    title: "X (Twitter)",
    subtitle: "@supratimtwt",
    url: "https://x.com/supratimtwt",
    isExternal: true,
    icon: <TwitterIcon className="w-4 h-4 text-white" />,
  },
  {
    title: "LinkedIn",
    subtitle: "in/supratimdhara",
    url: "https://www.linkedin.com/in/supratimdhara/",
    isExternal: true,
    icon: <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />,
  },
  {
    title: "Blogs and Articles",
    subtitle: "/blog",
    url: "/blog",
    isExternal: false,
    icon: <BookOpen className="w-4 h-4 text-[#F59E0B]" />,
  },
  {
    title: "Email",
    subtitle: "supratimdhara0@gmail.com",
    url: "mailto:supratimdhara0@gmail.com",
    isExternal: true,
    icon: <Mail className="w-4 h-4 text-[#FF3B30]" />,
  },
];

export default function ConnectClient() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("supratimdhara0@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] flex flex-col justify-between py-20 px-6 font-sans">
      <div className="w-full max-w-md mx-auto">
        {/* Profile Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-xs font-mono text-[#666666] hover:text-white transition-colors block mb-8"
          >
            ← supratim.dev
          </Link>

          <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">
            Supratim Dhara
          </h1>
          <p className="text-sm text-[#888888] font-light">
            Systems Architect & Founder · Kolkata, India
          </p>
        </div>

        {/* Minimal Link List with App Logos */}
        <div className="space-y-3">
          {LINKS.map((link) => {
            const content = (
              <div className="group flex items-center justify-between p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-200">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {link.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white group-hover:text-white transition-colors">
                      {link.title}
                    </div>
                    <div className="text-xs text-[#777777] font-mono mt-0.5">
                      {link.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#666666] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            );

            return link.isExternal ? (
              <a
                key={link.title}
                href={link.url}
                target={link.url.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="block"
              >
                {content}
              </a>
            ) : (
              <Link key={link.title} href={link.url} className="block">
                {content}
              </Link>
            );
          })}
        </div>

        {/* Direct Quick Copy Button */}
        <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#888888]">
          <span>supratimdhara0@gmail.com</span>
          <button
            onClick={copyEmail}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-xs font-mono text-[#444444] mt-16">
        © {new Date().getFullYear()} Supratim Dhara
      </footer>
    </div>
  );
}
