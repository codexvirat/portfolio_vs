import Link from "next/link";

const caseStudies = [
  {
    id: "case-fintech",
    tag: "SaaS / Fintech",
    tagColor: "badge-violet",
    title: "₹0 → ₹4L/month in 90 Days",
    client: "PayEase — Fintech Startup",
    summary:
      "A fintech founder came to us with an idea and a deck. We built the MVP, launched, and helped them acquire 400+ paying users in 3 months.",
    results: [
      { metric: "400+", label: "Paying Users" },
      { metric: "₹4L/mo", label: "MRR" },
      { metric: "90 days", label: "To Launch" },
    ],
    stack: ["Next.js", "Supabase", "Stripe", "GPT-4"],
    href: "/case-studies#payease",
    accentColor: "from-violet-600",
  },
  {
    id: "case-edtech",
    tag: "EdTech / Platform",
    tagColor: "badge-cyan",
    title: "1,200 Students in 45 Days",
    client: "SkillDojo — Learning Platform",
    summary:
      "Rebuilt an outdated LMS into a modern, fast platform. Mobile-first redesign + AI-personalized learning paths = 3x course completions.",
    results: [
      { metric: "1,200+", label: "Active Students" },
      { metric: "3x", label: "Completions" },
      { metric: "45 days", label: "Rebuild Time" },
    ],
    stack: ["React", "Node.js", "PostgreSQL", "OpenAI"],
    href: "/case-studies#skilldojo",
    accentColor: "from-cyan-600",
  },
  {
    id: "case-ecom",
    tag: "E-Commerce / AI",
    tagColor: "badge-green",
    title: "340% ROAS on Ad Spend",
    client: "WearHive — D2C Fashion Brand",
    summary:
      "Built an AI-powered product recommendation engine + overhauled their conversion funnel. Result: 340% return on every rupee spent on ads.",
    results: [
      { metric: "340%", label: "ROAS" },
      { metric: "2.8x", label: "Conversion Rate" },
      { metric: "60 days", label: "Campaign Window" },
    ],
    stack: ["Shopify", "Python", "OpenAI", "Meta Ads"],
    href: "/case-studies#wearhive",
    accentColor: "from-emerald-600",
  },
];

export default function CaseStudiesPreview() {
  return (
    <section id="case-studies-preview" className="section-padding">
      <div className="container-cv">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto">Case Studies</div>
          <h2 className="font-display text-4xl md:text-5xl font-800 mb-4">
            Real Work.{" "}
            <span className="text-gradient">Real Numbers.</span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-xl mx-auto">
            We measure success in revenue generated, users acquired, and lives
            changed. Here&apos;s what we&apos;ve built.
          </p>
        </div>

        {/* Case study cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {caseStudies.map((study) => (
            <div key={study.id} id={study.id} className="card-glass p-7 flex flex-col group">
              {/* Accent top bar */}
              <div className={`h-1 rounded-full bg-gradient-to-r ${study.accentColor} to-transparent mb-5`} />

              <span className={`badge ${study.tagColor} mb-4 self-start`}>{study.tag}</span>

              <h3 className="font-display text-xl font-800 mb-2 group-hover:text-gradient transition-all">
                {study.title}
              </h3>
              <p className="text-violet-400 text-xs font-semibold mb-4 uppercase tracking-wide">
                {study.client}
              </p>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6 flex-1">
                {study.summary}
              </p>

              {/* Results */}
              <div className="grid grid-cols-3 gap-2 mb-5 p-3 rounded-xl bg-[#0d0d16] border border-[#1c1c2e]">
                {study.results.map((r) => (
                  <div key={r.label} className="text-center">
                    <div className="font-display font-800 text-white text-sm">{r.metric}</div>
                    <div className="text-[#6b7280] text-xs">{r.label}</div>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {study.stack.map((tech) => (
                  <span key={tech} className="text-xs px-2 py-0.5 rounded-full bg-[#12121e] border border-[#1c1c2e] text-[#9ca3af]">
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={study.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
              >
                Read Case Study →
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/case-studies" id="case-studies-view-all" className="btn-secondary">
            View All Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
