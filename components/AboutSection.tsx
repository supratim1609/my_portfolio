"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { VideoModal } from "./VideoModal";

const SPEAKING_ENGAGEMENTS = [
  {
    event: "FlutterCon India 2026",
    role: "Speaker",
    detail: "\"Zero to 200,000 Users: Architecting Production-Grade Flutter Systems That Don't Break.\"",
  },
  {
    event: "DevFest Ahlen (Germany)",
    role: "International Speaker",
    detail: "Technical talk on resilient software architecture and systems engineering.",
  },
  {
    event: "Flutter India Roadshow 2024",
    role: "Speaker",
    detail: "Production Flutter architecture, state pipelines, and performance.",
  },
  {
    event: "50+ Technical Talks & Judging",
    role: "Speaker · Judge · Mentor",
    detail: "Hackathon judge at Diversion 2025 & 2026, Binary 2025 & 2026, Rebase 01 · 3+ years mentoring.",
  },
];

const SESSIONS = [
  {
    id: "bjIaitZA8uM",
    title: "Latest Technical Talk",
    type: "Latest Session",
    featured: true,
  },
  {
    id: "I58UFC0EZMY",
    title: "Building Resilient Architecture",
    type: "Technical Session",
    featured: false,
  },
  {
    id: "CY7yXHgQAck",
    title: "Scaling Production Systems",
    type: "Conference Talk",
    featured: false,
  },
];

export default function AboutSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[rgba(242,239,233,0.12)]">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-3">
              05 / About &amp; Speaking
            </p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-5xl font-serif leading-[1.08] text-[#F2EFE9]"
            >
              Software engineer, systems builder, technical founder.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#8E8C86] leading-relaxed max-w-2xl">
            <p className="text-[#F2EFE9]">
              I&apos;m Supratim Dhara, based in Kolkata, India.
            </p>
            <p>
              I work at the intersection of mobile systems, distributed infrastructure, and
              developer tooling, focusing on what happens beneath frameworks when real constraints
              show up: congested networks, memory-bound devices, or split-model inference.
            </p>
          </div>
        </div>

        {/* Speaking & Recorded Sessions */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8E8C86] mb-6">
              Speaking &amp; Community
            </h3>
            <div className="border-t border-[rgba(242,239,233,0.12)]">
              {SPEAKING_ENGAGEMENTS.map((item) => (
                <div
                  key={item.event}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-4 border-b border-[rgba(242,239,233,0.12)] items-baseline"
                >
                  <div className="sm:col-span-4 text-sm sm:text-base font-medium text-[#F2EFE9]">
                    {item.event}
                  </div>
                  <div className="sm:col-span-3 font-mono text-[11px] uppercase tracking-wider text-[#EE4B3E]">
                    {item.role}
                  </div>
                  <div className="sm:col-span-5 text-sm text-[#8E8C86] leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#EE4B3E] mb-6">
              Recorded Talks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SESSIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveVideo(s.id)}
                  data-cursor="WATCH"
                  className={`group text-left border border-[rgba(242,239,233,0.16)] bg-[#141416] p-3 hover:border-[#EE4B3E] transition-colors flex flex-col gap-3 ${
                    s.featured ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="relative w-full aspect-video bg-[#0C0C0D] overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${s.id}/maxresdefault.jpg`}
                      alt={s.title}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0C0C0D]/80 border border-white/25 group-hover:bg-[#EE4B3E] group-hover:border-[#EE4B3E] transition-colors">
                        <Play size={15} className="text-white fill-white translate-x-[1px]" />
                      </span>
                    </span>
                  </div>
                  <div className="px-1 pb-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#EE4B3E]">
                      {s.type}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#F2EFE9] group-hover:text-[#EE4B3E] transition-colors mt-0.5">
                      {s.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={!!activeVideo}
        videoId={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
