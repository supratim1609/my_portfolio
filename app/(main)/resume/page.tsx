import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintResumeButton from "@/components/PrintResumeButton";

export const metadata = {
  title: "Resume",
  description:
    "Engineering resume of Supratim Dhara — Software Engineer, Systems Builder & Technical Founder based in Kolkata, India.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#0C0C0D] text-[#F2EFE9] pt-14 pb-24 px-5 sm:px-8 lg:px-12 print:bg-white print:text-black print:pt-4 print:pb-4">
      <div className="mx-auto max-w-3xl">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[rgba(242,239,233,0.14)]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8E8C86] hover:text-[#D92B1E] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>
          <PrintResumeButton />
        </div>

        <header className="pb-8 border-b border-[rgba(242,239,233,0.18)] print:border-neutral-300">
          <h1 className="text-4xl sm:text-5xl font-serif tracking-tight mb-2">
            Supratim Dhara
          </h1>
          <p className="text-base text-[#8E8C86] print:text-neutral-700 mb-3">
            Software Engineer · Systems Builder · Technical Founder
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#8E8C86] print:text-neutral-600">
            <span>Kolkata, India</span>
            <span>supratimdhara0@gmail.com</span>
            <span>github.com/supratim1609</span>
            <span>linkedin.com/in/supratimdhara</span>
            <span>supratimdev.qzz.io</span>
          </div>
        </header>

        <section className="py-6 border-b border-[rgba(242,239,233,0.12)] print:border-neutral-300">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] print:text-neutral-600 mb-3">
            Core Engineering Focus
          </h2>
          <p className="text-sm leading-relaxed text-[#F2EFE9] print:text-neutral-800">
            Flutter &amp; Dart Engineering · Distributed Systems &amp; Backend Infrastructure · AI Inference
            Runtimes (Rust / WebAssembly) · High-Concurrency Event &amp; QR Systems · Developer Tooling
            &amp; Open Source · Technical Leadership
          </p>
        </section>

        <section className="py-6 border-b border-[rgba(242,239,233,0.12)] print:border-neutral-300 space-y-5">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] print:text-neutral-600">
            Experience
          </h2>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold">Co-founder &amp; CTO — BechoHub</h3>
              <span className="font-mono text-xs text-[#8E8C86] print:text-neutral-600">
                Current
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#8E8C86] print:text-neutral-700 leading-relaxed">
              Currently architecting multi-merchant commerce infrastructure: Node.js and PostgreSQL
              services on AWS, Redis-backed inventory caching, and payment gateway integrations.
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold">
                Chief Technology Officer — Calverts Digital Technologies
              </h3>
              <span className="font-mono text-xs text-[#8E8C86] print:text-neutral-600">
                July 2025 — December 2025
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#8E8C86] print:text-neutral-700 leading-relaxed">
              Led technical strategy, system architecture, and engineering execution across
              production mobile and backend platforms.
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold">Founding Mobile Engineer — PegMan</h3>
              <span className="font-mono text-xs text-[#8E8C86] print:text-neutral-600">
                Founding Team
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#8E8C86] print:text-neutral-700 leading-relaxed">
              Owned mobile engineering from zero to production, establishing core Flutter
              architecture, state management, and release workflows.
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold">
                App Development Lead — Google Developer Student Clubs, UEM Kolkata
              </h3>
              <span className="font-mono text-xs text-[#8E8C86] print:text-neutral-600">
                2023 — 2024
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#8E8C86] print:text-neutral-700 leading-relaxed">
              Led mobile development workshops, mentored student engineers, and ran technical
              sessions on Flutter and app architecture.
            </p>
          </div>

          <div className="text-sm text-[#8E8C86] print:text-neutral-700">
            <strong className="text-[#F2EFE9] print:text-black">Earlier Experience:</strong>{" "}
            WaterDrops (Software Engineering) · 3sGroomers (Engineering Internship) · Early-stage startups &amp; independent freelance engineering
          </div>
        </section>

        <section className="py-6 border-b border-[rgba(242,239,233,0.12)] print:border-neutral-300 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] print:text-neutral-600">
            Selected Systems &amp; Open Source
          </h2>

          <ul className="space-y-3 text-sm text-[#8E8C86] print:text-neutral-700 leading-relaxed">
            <li>
              <strong className="text-[#F2EFE9] print:text-black">FlockML:</strong> Experimental
              distributed AI inference runtime (30-layer SmolLM2-135M split across 2 partitions,
              OpenAI-compatible REST &amp; SSE, TLS 1.3/mTLS, bounded backpressure; 43/43 verification
              tests passing) and 38KB Rust/WebAssembly edge core.
            </li>
            <li>
              <strong className="text-[#F2EFE9] print:text-black">Rivet Framework:</strong>{" "}
              High-performance multi-isolate Dart backend framework with prefix trie router and
              Shelf adapter. Reported 35,786 req/s vs. 8,612 req/s for Shelf (4.15x) in v1.2.0
              local benchmarks.
            </li>
            <li>
              <strong className="text-[#F2EFE9] print:text-black">Production QR Infrastructure:</strong>{" "}
              Registration, signed pass generation, and gate verification architecture handling
              55,000+ registrations and 47,000+ scans in a 3-day live event; 200,000+ QR-pass
              infrastructure experience across deployments.
            </li>
            <li>
              <strong className="text-[#F2EFE9] print:text-black">bloc_event_debouncer:</strong>{" "}
              Open-source Flutter/Dart EventTransformer package for BLoC debounce and trailing
              throttle pipelines (100+ downloads at measurement).
            </li>
          </ul>
        </section>

        <section className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] print:text-neutral-600 mb-3">
              Speaking &amp; Community
            </h2>
            <ul className="space-y-2 text-sm text-[#8E8C86] print:text-neutral-700">
              <li>
                FlutterCon India 2026 Speaker: &ldquo;Zero to 200,000 Users: Architecting
                Production-Grade Flutter Systems That Don&apos;t Break.&rdquo;
              </li>
              <li>50+ technical talks (DevFest Ahlen Germany, Flutter India Roadshow 2024).</li>
              <li>Hackathon Judge (Diversion, Binary, Rebase 01) · 3+ years mentoring.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] print:text-neutral-600 mb-3">
              Education
            </h2>
            <p className="text-sm font-semibold text-[#F2EFE9] print:text-black">
              B.Tech in Computer Science &amp; Engineering
            </p>
            <p className="text-sm text-[#8E8C86] print:text-neutral-700">
              University of Engineering &amp; Management (UEM), Kolkata (2021 — 2025)
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
