import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const METRICS = [
  {
    figure: "55,000+",
    unit: "registrations",
    sub: "47,000+ QR scans in 3 days",
    detail: "Single three-day production event deployment handled end-to-end.",
    href: "/work/qr-infrastructure",
    ratio: 100,
  },
  {
    figure: "200,000+",
    unit: "QR passes",
    sub: "Multi-deployment scale",
    detail: "Broader QR-pass infrastructure engineered across separate production systems.",
    href: "/work/qr-infrastructure",
    ratio: 85,
  },
  {
    figure: "35,786",
    unit: "req / sec",
    sub: "4.15× vs. Shelf (8,612 req/s)",
    detail: "Rivet v1.2.0 local multi-core benchmark · 2.79 ms average latency.",
    href: "/work/rivet",
    ratio: 78,
  },
  {
    figure: "43 / 43",
    unit: "tests passed",
    sub: "SmolLM2-135M · 30 layers / 2 partitions",
    detail: "Current FlockML verification suite covering partitioning, mTLS, and backpressure.",
    href: "/work/flockml",
    ratio: 100,
  },
  {
    figure: "100+",
    unit: "downloads",
    sub: "bloc_event_debouncer",
    detail: "Open-source Flutter BLoC EventTransformer package at measurement date.",
    href: "/work/bloc-event-debouncer",
    ratio: 45,
  },
  {
    figure: "India '26",
    unit: "FlutterCon Speaker",
    sub: "Zero to 200,000 Users",
    detail: "Talk on architecting production-grade Flutter systems that survive scale.",
    href: "/#about",
    ratio: 65,
  },
];

export default function TheNumbers() {
  return (
    <section
      id="numbers"
      aria-labelledby="numbers-heading"
      className="relative overflow-hidden py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[rgba(242,239,233,0.12)] bg-[#141416]"
    >
      <div
        aria-hidden="true"
        className="halftone-plate pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-3">
              03 / The Numbers
            </p>
            <h2
              id="numbers-heading"
              className="text-3xl sm:text-5xl font-medium tracking-tight text-[#F2EFE9]"
            >
              Verified scale &amp; measured evidence.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8E8C86] max-w-sm">
            No synthetic vanity counters. Every figure links to its deployment, benchmark, or test suite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[rgba(242,239,233,0.14)]">
          {METRICS.map((m, idx) => (
            <Link
              key={m.sub}
              href={m.href}
              data-cursor="INSPECT"
              className="group flex flex-col justify-between p-7 sm:p-8 border-r border-b border-[rgba(242,239,233,0.14)] bg-[#0C0C0D] hover:bg-[#F2EFE9] hover:text-[#0C0C0D] transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#8E8C86] group-hover:text-[#595854] mb-6">
                  <span>0{idx + 1}</span>
                  <ArrowUpRight size={14} className="group-hover:text-[#D92B1E] transition-colors" />
                </div>

                <div className="flex items-baseline gap-2.5 mb-2">
                  <span className="text-4xl sm:text-5xl font-medium tracking-tight tabular-nums">
                    {m.figure}
                  </span>
                  <span className="font-serif italic text-xl text-[#8E8C86] group-hover:text-[#D92B1E] transition-colors">
                    {m.unit}
                  </span>
                </div>

                <p className="font-mono text-xs text-[#D92B1E] mb-4">{m.sub}</p>
                <p className="text-sm text-[#8E8C86] group-hover:text-[#0C0C0D]/80 leading-relaxed mb-6">
                  {m.detail}
                </p>
              </div>

              <div className="h-[2px] w-full bg-white/10 group-hover:bg-black/15">
                <div
                  className="h-full bg-[#F2EFE9] group-hover:bg-[#D92B1E] transition-colors"
                  style={{ width: `${m.ratio}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
