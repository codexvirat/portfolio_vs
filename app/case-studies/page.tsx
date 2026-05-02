import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "../components/CtaBanner";

export const metadata: Metadata = {
  title: "Case Studies — CodexVirat",
  description:
    "Real projects, real results. See how CodexVirat has helped startups and businesses grow with premium web development, AI tools, and digital strategies.",
};

const caseStudies = [
  {
    id: "payease",
    tag: "SaaS / Fintech",
    tagColor: "badge-violet",
    accentGradient: "from-violet-600 to-purple-800",
    timeline: "90 Days",
    title: "₹0 to ₹4L/month MRR: How We Built PayEase from Scratch",
    client: "PayEase",
    clientRole: "Fintech Startup — Founder: Rohan Sharma",
    challenge:
      "Rohan had a validated idea — a simplified invoicing & payment tool for Indian freelancers — but zero technical co-founder. He'd been quoted ₹8–12L by agencies and 18 months by dev shops. He came to CodexVirat with ₹1.5L and 3 months.",
    approach: [
      "Week 1–2: Product scoping + technical architecture design",
      "Week 3–6: Core MVP — auth, invoicing engine, Razorpay integration",
      "Week 7–8: Dashboard, notifications, onboarding flow",
      "Week 9–10: Beta launch, feedback, rapid iteration",
      "Week 11–12: Public launch + growth hacking sprint",
    ],
    results: [
      { metric: "400+", label: "Paying Subscribers" },
      { metric: "₹4L/mo", label: "Monthly Recurring Revenue" },
      { metric: "90 days", label: "Idea to Revenue" },
      { metric: "₹1.5L", label: "Total Build Cost" },
    ],
    stack: ["Next.js 16", "Supabase", "Razorpay", "Resend", "Vercel", "Tailwind CSS"],
    quote: "We built the same thing cheaper agencies quoted for 18 months — and we launched in 90 days. CodexVirat is the only tech partner I'll ever work with.",
    quoteAuthor: "Rohan Sharma, Founder — PayEase",
  },
  {
    id: "skilldojo",
    tag: "EdTech / Platform",
    tagColor: "badge-cyan",
    accentGradient: "from-cyan-600 to-blue-800",
    timeline: "45 Days",
    title: "3x Course Completions: Rebuilding SkillDojo for the Modern Learner",
    client: "SkillDojo",
    clientRole: "Online Learning Platform — Founder: Priya Nair",
    challenge:
      "SkillDojo was built on WordPress 4 years ago and was hemorrhaging users to competitors with modern UX. 12% course completion rate. Mobile experience was broken. SEO was non-existent.",
    approach: [
      "Full UX audit — identified 23 critical friction points",
      "Rebuilt on Next.js + video streaming optimized for slow connections",
      "AI-personalized learning path recommendations",
      "Mobile-first redesign with offline capability",
      "SEO overhaul — targeted 80+ long-tail keywords",
    ],
    results: [
      { metric: "1,200+", label: "Active Students" },
      { metric: "38%", label: "Course Completion Rate (3x)" },
      { metric: "45 days", label: "Complete Rebuild" },
      { metric: "+280%", label: "Organic Traffic in 60 days" },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "OpenAI", "Cloudflare Stream", "Tailwind CSS"],
    quote: "My completion rates went from 12% to 38% in 2 months. That's real money — from real students who actually finish what they start. CodexVirat delivered beyond expectation.",
    quoteAuthor: "Priya Nair, Founder — SkillDojo",
  },
  {
    id: "wearhive",
    tag: "E-Commerce / AI",
    tagColor: "badge-green",
    accentGradient: "from-emerald-600 to-teal-800",
    timeline: "60 Days",
    title: "340% ROAS: Turning WearHive Into an AI-Powered Growth Machine",
    client: "WearHive",
    clientRole: "D2C Fashion Brand — Founder: Sneha Reddy",
    challenge:
      "Sneha was spending ₹2L/month on Meta ads with a 0.9 ROAS — losing money on every rupee. Her Shopify store had a 1.1% conversion rate. She was 3 months from shutting down.",
    approach: [
      "Full conversion audit of the Shopify store — 18 critical fixes",
      "AI product recommendation engine (increases AOV by 34%)",
      "Rebuilt Meta ad structure + creative testing framework",
      "Email automation: abandoned cart, post-purchase, winback",
      "A/B tested landing pages for each ad set",
    ],
    results: [
      { metric: "340%", label: "ROAS on Ad Spend" },
      { metric: "2.8%", label: "Conversion Rate (from 1.1%)" },
      { metric: "₹6.8L/mo", label: "Revenue (from ₹1.8L)" },
      { metric: "60 days", label: "Campaign Window" },
    ],
    stack: ["Shopify", "Python", "OpenAI", "Meta Ads", "Klaviyo", "Google Analytics 4"],
    quote: "I was ready to quit. CodexVirat turned a dying brand into a profitable machine. The 340% ROAS isn't a fluke — it's the system they built for us.",
    quoteAuthor: "Sneha Reddy, Founder — WearHive",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section id="case-studies-hero" className="relative pt-36 pb-20 overflow-hidden bg-grid">
        <div className="glow-orb glow-orb-violet absolute top-0 right-0 w-[600px] h-[400px] opacity-20" />
        <div className="container-cv relative z-10 text-center">
          <div className="section-label mx-auto">Case Studies</div>
          <h1 className="font-display text-5xl md:text-7xl font-800 mb-6 leading-tight">
            Real Work.
            <br />
            <span className="text-gradient">Real Numbers.</span>
          </h1>
          <p className="text-[#9ca3af] text-xl max-w-xl mx-auto leading-relaxed">
            We don&apos;t do vanity metrics. Every case study is a business story
            with a measurable beginning, process, and result.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <div className="py-12">
        {caseStudies.map((study, idx) => (
          <section
            key={study.id}
            id={study.id}
            className={`section-padding ${idx % 2 === 1 ? "bg-[#0d0d16]" : ""}`}
          >
            <div className="container-cv">
              {/* Card header */}
              <div className="mb-12">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`badge ${study.tagColor}`}>{study.tag}</span>
                  <span className="text-[#6b7280] text-sm">• {study.timeline}</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-800 mb-2">
                  {study.title}
                </h2>
                <p className="text-violet-400 text-sm font-semibold uppercase tracking-wide">
                  Client: {study.clientRole}
                </p>
              </div>

              {/* Results strip */}
              <div className={`rounded-2xl bg-gradient-to-r ${study.accentGradient} p-px mb-12`}>
                <div className="rounded-2xl bg-[#0d0d16] p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-5">
                    Results
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {study.results.map((r) => (
                      <div key={r.label} className="text-center">
                        <div className="font-display text-3xl font-800 text-gradient mb-1">
                          {r.metric}
                        </div>
                        <div className="text-[#9ca3af] text-sm">{r.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left — Challenge + Approach */}
                <div>
                  <div className="mb-8">
                    <h3 className="font-display font-700 text-lg mb-4 text-white">The Challenge</h3>
                    <p className="text-[#9ca3af] leading-relaxed">{study.challenge}</p>
                  </div>

                  <div>
                    <h3 className="font-display font-700 text-lg mb-4 text-white">Our Approach</h3>
                    <ul className="flex flex-col gap-3">
                      {study.approach.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[#d1d5db]">
                          <span className="w-6 h-6 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 text-xs font-bold flex-shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right — Quote + Stack + CTA */}
                <div>
                  {/* Quote */}
                  <div className="card-glass p-7 rounded-2xl mb-6">
                    <div className="text-4xl text-violet-400/30 font-display leading-none mb-3">&ldquo;</div>
                    <p className="text-[#d1d5db] leading-relaxed italic mb-4">{study.quote}</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold font-mono">
                        {study.quoteAuthor[0]}
                      </div>
                      <div>
                        <div className="text-white text-sm font-semibold">{study.quoteAuthor.split(",")[0]}</div>
                        <div className="text-[#6b7280] text-xs">{study.quoteAuthor.split(",").slice(1).join(",")}</div>
                      </div>
                    </div>
                  </div>

                  {/* Stack */}
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-3">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <span key={tech} className="badge badge-violet">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <Link href="/contact" id={`case-study-cta-${study.id}`} className="btn-primary">
                    Build Something Like This
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBanner />
    </>
  );
}
