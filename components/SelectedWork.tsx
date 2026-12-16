import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OTHER_EXPERIMENTS } from "@/lib/case-studies";

export default function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 pb-6 border-b border-[rgba(242,239,233,0.12)] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-3">
              02 / Selected Projects
            </p>
            <h2
              id="work-heading"
              className="text-3xl sm:text-5xl font-medium tracking-tight text-[#F2EFE9]"
            >
              Systems built, measured, and shipped.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8E8C86] max-w-sm">
            Each project links to a dedicated technical case study covering architecture, trade-offs, and limitations.
          </p>
        </div>

        {/* PROJECT 01: FLOCKML — Pipeline-Parallel Topology Spread */}
        <article className="pb-20 mb-20 border-b border-[rgba(242,239,233,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#8E8C86] mb-4">
                <span className="text-[#D92B1E]">01</span>
                <span>Distributed AI Inference Runtime</span>
              </div>

              <Link href="/work/flockml" data-cursor="READ" className="group inline-block">
                <h3 className="text-5xl sm:text-6xl font-medium tracking-tight text-[#F2EFE9] transition-all duration-300 group-hover:italic group-hover:font-serif group-hover:text-[#D92B1E] mb-5">
                  FlockML
                </h3>
              </Link>

              <p className="text-base text-[#8E8C86] leading-relaxed mb-6">
                An experimental distributed AI inference runtime splitting SmolLM2-135M (30 layers)
                across two worker partitions over TLS 1.3 / mTLS, with OpenAI-compatible REST &amp;
                SSE streaming and bounded backpressure, alongside a 38KB Rust/Wasm edge core.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#F2EFE9] mb-8">
                <span>43/43 tests passing</span>
                <span className="text-[#8E8C86]">·</span>
                <span>30 layers / 2 partitions</span>
                <span className="text-[#8E8C86]">·</span>
                <span>38KB Wasm core</span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/work/flockml"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 border-b border-[#F2EFE9] pb-0.5 text-sm font-medium text-[#F2EFE9] hover:text-[#D92B1E] hover:border-[#D92B1E] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/flock-ml"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8E8C86] hover:text-[#F2EFE9] transition-colors"
                >
                  <span>/flock-ml</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[rgba(242,239,233,0.14)] bg-[#141416] p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#8E8C86] mb-6 pb-3 border-b border-[rgba(242,239,233,0.1)]">
                <span>Pipeline-Parallel Execution Topology</span>
                <span>SmolLM2-135M (Experimental)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    stage: "STAGE 01",
                    title: "Client / OpenAI REST & SSE",
                    desc: "/v1/chat/completions admission into coordinator bounded queue.",
                  },
                  {
                    stage: "STAGE 02",
                    title: "Bounded Backpressure",
                    desc: "Rejects or throttles excess load instead of unbounded activation queueing.",
                  },
                  {
                    stage: "STAGE 03",
                    title: "Partition 1 (Layers 0–14)",
                    desc: "Computes first 15 transformer layers; streams activations over TLS 1.3 / mTLS.",
                  },
                  {
                    stage: "STAGE 04",
                    title: "Partition 2 (Layers 15–29)",
                    desc: "Completes remaining 15 layers + LM head; streams tokens back via SSE.",
                  },
                ].map((node) => (
                  <div
                    key={node.stage}
                    className="border border-[rgba(242,239,233,0.12)] bg-[#0C0C0D] p-4"
                  >
                    <span className="font-mono text-[10px] text-[#D92B1E]">{node.stage}</span>
                    <h4 className="text-sm font-semibold text-[#F2EFE9] mt-1">{node.title}</h4>
                    <p className="text-xs text-[#8E8C86] mt-1 leading-relaxed">{node.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* PROJECT 02: RIVET — Benchmark-Led Asymmetric Spread */}
        <article className="pb-20 mb-20 border-b border-[rgba(242,239,233,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 border-l-2 border-[#D92B1E] pl-6 sm:pl-8 py-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#8E8C86] mb-3">
                Rivet v1.2.0 Local HTTP Benchmark
              </p>
              <div className="text-5xl sm:text-7xl font-medium tracking-tight text-[#F2EFE9] tabular-nums">
                35,786{" "}
                <span className="font-serif italic font-normal text-2xl sm:text-3xl text-[#8E8C86]">
                  req/s
                </span>
              </div>

              <div className="mt-8 space-y-4">
                <div>
                  <div className="flex justify-between font-mono text-xs mb-1.5">
                    <span className="font-medium text-[#F2EFE9]">Rivet v1.2.0 (Multi-Isolate + Trie)</span>
                    <span className="text-[#D92B1E]">35,786 req/s (4.15×)</span>
                  </div>
                  <div className="h-2.5 w-full bg-white/10">
                    <div className="h-full w-full bg-[#D92B1E]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-xs mb-1.5">
                    <span className="text-[#8E8C86]">Shelf (Baseline)</span>
                    <span className="text-[#8E8C86]">8,612 req/s</span>
                  </div>
                  <div className="h-2.5 w-full bg-white/10">
                    <div className="h-full w-[24%] bg-[#F2EFE9]" />
                  </div>
                </div>
              </div>

              <p className="mt-4 font-mono text-[11px] text-[#8E8C86]">
                2.79 ms average latency · Synthetic HTTP benchmark on identical local hardware.
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#8E8C86] mb-4">
                <span className="text-[#D92B1E]">02</span>
                <span>Dart Backend Framework</span>
              </div>

              <Link href="/work/rivet" data-cursor="READ" className="group inline-block">
                <h3 className="text-5xl sm:text-6xl font-medium tracking-tight text-[#F2EFE9] transition-all duration-300 group-hover:italic group-hover:font-serif group-hover:text-[#D92B1E] mb-5">
                  Rivet
                </h3>
              </Link>

              <p className="text-base text-[#8E8C86] leading-relaxed mb-6">
                Built so Flutter teams can write backend services in Dart without giving up
                multi-core throughput. Features an O(k) prefix trie router, out-of-the-box isolate
                scaling, WebSockets, and a Shelf adapter for existing middleware.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/work/rivet"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 border-b border-[#F2EFE9] pb-0.5 text-sm font-medium text-[#F2EFE9] hover:text-[#D92B1E] hover:border-[#D92B1E] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="https://supratim1609.github.io/rivet_landing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8E8C86] hover:text-[#F2EFE9] transition-colors"
                >
                  <span>Project Site</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* PROJECT 03: PRODUCTION QR INFRASTRUCTURE — Horizontal 4-Stage Rail */}
        <article className="pb-20 mb-20 border-b border-[rgba(242,239,233,0.12)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#8E8C86] mb-4">
                <span className="text-[#D92B1E]">03</span>
                <span>Production QR Infrastructure</span>
              </div>

              <Link href="/work/qr-infrastructure" data-cursor="READ" className="group inline-block">
                <h3 className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F2EFE9] transition-all duration-300 group-hover:italic group-hover:font-serif group-hover:text-[#D92B1E] mb-4">
                  QR Registration &amp; Verification Infrastructure
                </h3>
              </Link>

              <p className="text-base text-[#8E8C86] leading-relaxed">
                High-concurrency registration, signed pass generation, and venue gate verification
                built for congested networks and low-light mobile scanning.
              </p>
            </div>

            <Link
              href="/work/qr-infrastructure"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 border-b border-[#F2EFE9] pb-0.5 text-sm font-medium text-[#F2EFE9] hover:text-[#D92B1E] hover:border-[#D92B1E] transition-colors w-fit shrink-0"
            >
              <span>Read Case Study</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[rgba(242,239,233,0.12)]">
            {[
              {
                step: "01 / INGEST",
                title: "Registration Flow",
                desc: "Idempotent registration writes to PostgreSQL with async pass-generation queues.",
              },
              {
                step: "02 / ISSUE",
                title: "Signed Pass",
                desc: "Cryptographically signed compact QR payloads tuned for fast camera autofocus.",
              },
              {
                step: "03 / VERIFY",
                title: "Flutter Gate Scanner",
                desc: "Instant local signature check in <1ms; keeps gates moving if venue 4G drops.",
              },
              {
                step: "04 / COMMIT",
                title: "Atomic Redis State",
                desc: "Check-and-set entry state prevents duplicate scans across concurrent gates.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 border-r border-b border-[rgba(242,239,233,0.12)] bg-[#141416]"
              >
                <p className="font-mono text-[11px] text-[#D92B1E] mb-2">{item.step}</p>
                <h4 className="text-base font-medium text-[#F2EFE9] mb-2">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#8E8C86] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-[#8E8C86]">
            <span>
              <strong className="text-[#F2EFE9]">55,000+</strong> registrations &amp;{" "}
              <strong className="text-[#F2EFE9]">47,000+</strong> scans in 3-day deployment
            </span>
            <span>
              <strong className="text-[#F2EFE9]">200,000+</strong> QR-pass infrastructure across separate deployments
            </span>
          </div>
        </article>

        {/* PROJECT 04: BLOC EVENT DEBOUNCER & OTHER VERIFIED SYSTEMS */}
        <article>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#8E8C86] mb-3">
                <span className="text-[#D92B1E]">04</span>
                <span>Open Source &amp; Other Systems</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F2EFE9]">
                bloc_event_debouncer &amp; Production Systems
              </h3>
            </div>
            <Link
              href="/work/bloc-event-debouncer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 border-b border-[#F2EFE9] pb-0.5 text-sm font-medium text-[#F2EFE9] hover:text-[#D92B1E] hover:border-[#D92B1E] transition-colors w-fit"
            >
              <span>bloc_event_debouncer Case Study</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="border-t border-[rgba(242,239,233,0.12)]">
            <Link
              href="/work/bloc-event-debouncer"
              data-cursor="READ"
              className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 border-b border-[rgba(242,239,233,0.12)] hover:bg-[#141416] px-2 transition-colors items-baseline"
            >
              <div className="md:col-span-3 font-medium text-base text-[#F2EFE9] group-hover:text-[#D92B1E] transition-colors">
                bloc_event_debouncer
              </div>
              <div className="md:col-span-2 font-mono text-xs text-[#8E8C86]">
                100+ pub.dev downloads
              </div>
              <div className="md:col-span-6 text-sm text-[#8E8C86]">
                Plug-and-play EventTransformer for Flutter BLoC solving noisy event bursts and trailing-throttle race conditions.
              </div>
              <div className="md:col-span-1 md:text-right font-mono text-xs text-[#F2EFE9]">
                →
              </div>
            </Link>

            {OTHER_EXPERIMENTS.map((exp) => (
              <div
                key={exp.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 border-b border-[rgba(242,239,233,0.12)] px-2 items-baseline"
              >
                <div className="md:col-span-3 font-medium text-base text-[#F2EFE9]">
                  {exp.title}
                </div>
                <div className="md:col-span-2 font-mono text-xs text-[#8E8C86]">
                  {exp.domain}
                </div>
                <div className="md:col-span-7 text-sm text-[#8E8C86]">
                  {exp.technicalHighlight}
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
