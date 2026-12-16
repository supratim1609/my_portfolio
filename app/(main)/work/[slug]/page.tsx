import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case Study Not Found" };

  return {
    title: `${cs.title} — ${cs.category}`,
    description: cs.summary,
    openGraph: {
      title: `${cs.title} | SUPRATIM®`,
      description: cs.summary,
      url: `https://supratimdev.qzz.io/work/${cs.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) {
    notFound();
  }

  const currentIdx = CASE_STUDIES.findIndex((item) => item.slug === cs.slug);
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": `${cs.title} — ${cs.category}`,
    "description": cs.summary,
    "url": `https://supratimdev.qzz.io/work/${cs.slug}`,
    "author": {
      "@type": "Person",
      "name": "Supratim Dhara",
      "url": "https://supratimdev.qzz.io"
    },
    "keywords": cs.stack.join(", "),
  };

  return (
    <article className="min-h-screen bg-[#0C0C0D] text-[#F2EFE9] pt-14 pb-28 px-5 sm:px-8 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8E8C86] hover:text-[#D92B1E] transition-colors mb-12"
        >
          <ArrowLeft size={14} />
          <span>Selected Projects</span>
        </Link>

        <header className="pb-12 border-b border-[rgba(242,239,233,0.14)]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#8E8C86] mb-4">
            <span className="text-[#D92B1E]">{cs.index}</span>
            <span>{cs.category}</span>
            <span>·</span>
            <span>{cs.role}</span>
            <span>·</span>
            <span>{cs.timeframe}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif text-[#F2EFE9] leading-[1.04] mb-6">
            {cs.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#8E8C86] leading-relaxed mb-8">
            {cs.summary}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {cs.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[rgba(242,239,233,0.14)] bg-[#141416] px-2.5 py-1 font-mono text-xs text-[#F2EFE9]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {cs.links.map((link) => {
              const isExternal = link.href.startsWith("http");
              return isExternal ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#F2EFE9] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0C0C0D] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 border border-[#F2EFE9] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0C0C0D] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight size={13} />
                </Link>
              );
            })}
          </div>
        </header>

        <div className="divide-y divide-[rgba(242,239,233,0.12)]">
          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              01 / The Problem
            </h2>
            <div className="space-y-4 text-base text-[#8E8C86] leading-relaxed">
              {cs.problem.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <h3 className="text-xl font-serif text-[#F2EFE9] mt-8 mb-4">
              Why Existing Approaches Were Insufficient
            </h3>
            <ul className="space-y-3 text-base text-[#8E8C86] leading-relaxed list-disc pl-5">
              {cs.whyExistingInsufficient.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              02 / Approach &amp; Architecture
            </h2>
            <div className="space-y-4 text-base text-[#8E8C86] leading-relaxed mb-8">
              {cs.approach.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="border border-[rgba(242,239,233,0.14)] bg-[#141416] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#8E8C86] mb-2">
                System Flow
              </p>
              <p className="text-sm text-[#F2EFE9] leading-relaxed mb-6">
                {cs.architectureSummary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cs.architectureFlow.map((node, i) => (
                  <div
                    key={node.id}
                    className="border border-[rgba(242,239,233,0.12)] bg-[#0C0C0D] p-4"
                  >
                    <div className="font-mono text-[11px] text-[#D92B1E] mb-1">
                      STAGE 0{i + 1}
                    </div>
                    <div className="text-sm font-semibold text-[#F2EFE9] mb-1">
                      {node.label}
                    </div>
                    <div className="text-xs text-[#8E8C86] leading-relaxed">
                      {node.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              03 / Engineering Decisions &amp; Trade-offs
            </h2>

            <div className="space-y-6 mb-10">
              {cs.decisions.map((d) => (
                <div key={d.title} className="border-l-2 border-[#D92B1E] pl-4">
                  <h3 className="text-base font-semibold text-[#F2EFE9] mb-1">
                    {d.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#8E8C86] leading-relaxed">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-serif text-[#F2EFE9] mb-4">
              Explicit Trade-offs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cs.tradeOffs.map((t) => (
                <div
                  key={t.title}
                  className="border border-[rgba(242,239,233,0.12)] bg-[#141416] p-5"
                >
                  <h4 className="text-sm font-semibold text-[#F2EFE9] mb-2">{t.title}</h4>
                  <p className="text-sm text-[#8E8C86] leading-relaxed">{t.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              04 / What Broke &amp; What I Learned
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-serif text-[#F2EFE9] mb-3">
                  Failure Modes Encountered
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-[#8E8C86] leading-relaxed list-disc pl-5">
                  {cs.whatBroke.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-serif text-[#F2EFE9] mb-3">
                  Key Takeaways
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-[#8E8C86] leading-relaxed list-disc pl-5">
                  {cs.whatILearned.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              05 / Benchmarks, Evidence &amp; Limitations
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {cs.benchmarks.map((b) => (
                <div
                  key={b.label}
                  className="border border-[rgba(242,239,233,0.14)] bg-[#141416] p-5"
                >
                  <div className="text-2xl font-medium text-[#F2EFE9] mb-1">
                    {b.value}
                  </div>
                  <div className="font-mono text-xs text-[#D92B1E] mb-2">
                    {b.label}
                  </div>
                  <p className="text-xs text-[#8E8C86] leading-relaxed">
                    {b.context}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-[rgba(242,239,233,0.14)] bg-[#0C0C0D] p-4 mb-8">
              <p className="font-mono text-xs text-[#8E8C86] uppercase tracking-wider mb-1">
                Environment &amp; Methodology Disclosure
              </p>
              <p className="text-sm text-[#F2EFE9] leading-relaxed">
                {cs.benchmarkEnvironment}
              </p>
            </div>

            <h3 className="text-lg font-serif text-[#F2EFE9] mb-3">
              Known Limitations &amp; Unproven Areas
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#8E8C86] leading-relaxed list-disc pl-5">
              {cs.limitations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="py-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#D92B1E] mb-5">
              06 / What&apos;s Next &amp; References
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#8E8C86] leading-relaxed list-disc pl-5 mb-8">
              {cs.whatsNext.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-5">
              {cs.references.map((ref) => {
                const isExternal = ref.href.startsWith("http");
                return isExternal ? (
                  <a
                    key={ref.label}
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2EFE9] underline decoration-[rgba(242,239,233,0.28)] underline-offset-4 hover:text-[#D92B1E] hover:decoration-[#D92B1E]"
                  >
                    <span>{ref.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <Link
                    key={ref.label}
                    href={ref.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2EFE9] underline decoration-[rgba(242,239,233,0.28)] underline-offset-4 hover:text-[#D92B1E] hover:decoration-[#D92B1E]"
                  >
                    <span>{ref.label}</span>
                    <ArrowRight size={14} />
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        <div className="mt-8 pt-10 border-t border-[rgba(242,239,233,0.14)] flex items-center justify-between">
          <div>
            <p className="font-mono text-xs text-[#8E8C86] uppercase tracking-wider mb-1">
              Next Case Study
            </p>
            <Link
              href={`/work/${nextStudy.slug}`}
              className="inline-flex items-center gap-2 text-2xl font-serif text-[#F2EFE9] hover:text-[#D92B1E] transition-colors"
            >
              <span>{nextStudy.title}</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
