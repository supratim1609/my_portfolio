const PRIMARY_ROLES = [
  {
    index: "01",
    org: "BechoHub",
    role: "Co-founder & CTO",
    period: "Current",
    summary:
      "Currently architecting and building a multi-merchant commerce infrastructure platform from the ground up.",
    responsibilities: [
      "Directing backend engineering for real-time inventory management, order workflows, and payment gateway integrations.",
      "Designing distributed Node.js and PostgreSQL services on AWS with Redis caching and resilient failure handling.",
    ],
    stack: ["Node.js", "PostgreSQL", "Redis", "AWS", "Commerce Systems"],
  },
  {
    index: "02",
    org: "Calverts Digital Technologies",
    role: "Chief Technology Officer",
    period: "July 2025 — December 2025",
    summary:
      "Led technical strategy, system architecture, and engineering execution across production client and internal platforms.",
    responsibilities: [
      "Owned end-to-end architecture decisions from product specification through deployment and production operations.",
      "Established engineering standards, reliability practices, and delivery workflows across mobile and backend systems.",
    ],
    stack: ["System Architecture", "Flutter & Dart", "Backend Infrastructure", "Technical Leadership"],
  },
  {
    index: "03",
    org: "PegMan",
    role: "Founding Mobile Engineer",
    period: "Founding Team",
    summary:
      "Owned mobile engineering from zero to production as the founding mobile engineer.",
    responsibilities: [
      "Built the core mobile application architecture, state management foundations, and client-side performance patterns.",
      "Established mobile release workflows and collaborated directly on product and API contracts.",
    ],
    stack: ["Flutter", "Dart", "Mobile Architecture", "State Management"],
  },
];

const EARLIER_ROLES = [
  {
    org: "GDSC UEM Kolkata",
    role: "App Development Lead",
    period: "2023 — 2024",
  },
  {
    org: "WaterDrops",
    role: "Software Engineering",
    period: "Previous",
  },
  {
    org: "3sGroomers",
    role: "Engineering Internship",
    period: "Internship",
  },
  {
    org: "Startups & Freelance",
    role: "Independent Systems & Mobile Consulting",
    period: "Multiple Engagements",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12 border-b border-[rgba(242,239,233,0.12)]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 pb-6 border-b border-[rgba(242,239,233,0.12)] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#EE4B3E] mb-3">
              01 / Experience
            </p>
            <h2
              id="experience-heading"
              className="text-3xl sm:text-5xl font-medium tracking-tight text-[#F2EFE9]"
            >
              Leadership, founding engineering, and systems ownership.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8E8C86] max-w-sm">
            Weighted toward technical leadership, 0-to-1 architecture, and production ownership.
          </p>
        </div>

        {/* Primary Leadership & Founding Roles */}
        <div className="divide-y divide-[rgba(242,239,233,0.12)] border-b border-[rgba(242,239,233,0.12)]">
          {PRIMARY_ROLES.map((item) => (
            <article
              key={item.org}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#8E8C86] mb-3">
                  <span className="text-[#D92B1E]">{item.index}</span>
                  <span>{item.period}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#F2EFE9] leading-tight">
                  {item.org}
                </h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#8E8C86]">
                  {item.role}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base sm:text-lg text-[#F2EFE9]/90 leading-relaxed mb-5 max-w-3xl">
                  {item.summary}
                </p>

                <ul className="space-y-2.5 text-sm sm:text-base text-[#8E8C86] leading-relaxed mb-6 max-w-3xl">
                  {item.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#D92B1E] shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[rgba(242,239,233,0.14)] bg-[#141416] px-2.5 py-1 font-mono text-[11px] text-[#8E8C86]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-10 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8C86] shrink-0">
            Earlier
          </span>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#8E8C86]">
            {EARLIER_ROLES.map((item) => (
              <span key={item.org}>
                <strong className="font-medium text-[#F2EFE9]">{item.org}</strong>{" "}
                <span className="font-mono text-xs text-[#8E8C86]">
                  · {item.role} ({item.period})
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
