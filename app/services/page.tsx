import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "../components/CtaBanner";

export const metadata: Metadata = {
  title: "Services — CodexVirat",
  description:
    "Premium web development, AI integration, SaaS development, digital marketing, UI/UX design, and mentorship services — built for results.",
};

const services = [
  {
    id: "web-dev",
    icon: "⚡",
    badge: "Most Popular",
    badgeColor: "badge-violet",
    title: "Web Development",
    subtitle: "Build once. Convert forever.",
    problem: "Your website is your hardest-working salesperson — but most sites are slow, ugly, and never convert. You're literally losing money every second.",
    solution: "We build blazing-fast, pixel-perfect web apps and websites with Next.js and React. Every element is engineered for conversion — not just aesthetics.",
    benefits: [
      "Sub-2s load times (90+ Lighthouse score)",
      "Mobile-first, fully responsive design",
      "SEO-optimized from day one",
      "CMS-ready for easy content updates",
      "A/B testing-ready architecture",
    ],
    deliverables: ["Custom UI/UX Design", "React / Next.js Build", "SEO Setup", "Analytics Integration"],
    timeline: "4–8 weeks",
    startingAt: "₹40,000",
  },
  {
    id: "ai-tools",
    icon: "🤖",
    badge: "Trending",
    badgeColor: "badge-cyan",
    title: "AI Integration",
    subtitle: "Work smarter. Scale faster.",
    problem: "Your competitors are using AI to automate, personalize, and outperform. You're still doing it manually. That gap widens every single day.",
    solution: "We embed state-of-the-art AI — GPT-4, Claude, Gemini — directly into your product or workflow. Custom-built, not cookie-cutter.",
    benefits: [
      "AI chatbots that actually close deals",
      "Automated content & email personalization",
      "RAG systems for internal knowledge bases",
      "AI-powered analytics & reporting",
      "200+ hrs/month saved on average",
    ],
    deliverables: ["AI Strategy Audit", "LLM Integration", "Custom Prompt Engineering", "Testing & QA"],
    timeline: "2–6 weeks",
    startingAt: "₹30,000",
  },
  {
    id: "saas",
    icon: "🚀",
    badge: "High ROI",
    badgeColor: "badge-green",
    title: "SaaS Development",
    subtitle: "From idea to MRR in 30 days.",
    problem: "Building a SaaS from scratch takes 6–12 months when you don't have the right team. By then, your window has closed and your competitor launched first.",
    solution: "We build production-ready SaaS platforms in 30–60 days. Auth, billing, multi-tenancy, APIs, dashboards — all included, all scalable.",
    benefits: [
      "MVP launch in 30 days",
      "Stripe billing & subscription management",
      "Multi-tenant architecture",
      "Role-based access control",
      "Scalable cloud infrastructure (AWS/Vercel)",
    ],
    deliverables: ["Product Roadmap", "Full-Stack Build", "Stripe Integration", "Deployment & DevOps"],
    timeline: "4–12 weeks",
    startingAt: "₹1,20,000",
  },
  {
    id: "marketing",
    icon: "📈",
    badge: "",
    badgeColor: "",
    title: "Digital Marketing",
    subtitle: "Data-driven growth. Every rupee accounted for.",
    problem: "You're pouring money into ads and content with no idea what's actually working. Your CAC is high, your ROAS is low, and you're guessing.",
    solution: "We build full-funnel marketing systems — SEO, paid ads, email sequences, and conversion optimization — all driven by data.",
    benefits: [
      "3–5x ROAS on paid campaigns",
      "Organic traffic growth in 90 days",
      "Email sequences with 40%+ open rates",
      "Weekly performance dashboards",
      "Conversion rate optimization (CRO)",
    ],
    deliverables: ["Growth Audit", "SEO + Content Plan", "Ad Campaign Setup", "Monthly Reporting"],
    timeline: "Ongoing (min. 3 months)",
    startingAt: "₹15,000/mo",
  },
  {
    id: "uiux",
    icon: "🎨",
    badge: "",
    badgeColor: "",
    title: "UI/UX Design",
    subtitle: "Design that sells. Experience that retains.",
    problem: "Bad design kills good products. If users can't figure out your product in 10 seconds, they're gone — and they're not coming back.",
    solution: "We design interfaces that feel intuitive, look premium, and guide users toward the actions that matter. From wireframes to polished Figma files.",
    benefits: [
      "User research & persona mapping",
      "Wireframes + interactive prototypes",
      "Full Figma design files (handover-ready)",
      "Design systems & component libraries",
      "Usability testing",
    ],
    deliverables: ["User Research", "Wireframes", "High-Fidelity Designs", "Design System"],
    timeline: "2–5 weeks",
    startingAt: "₹25,000",
  },
  {
    id: "mentorship",
    icon: "🧠",
    badge: "1:1 Slots Limited",
    badgeColor: "badge-violet",
    title: "Mentorship & Training",
    subtitle: "Go from learner to earner.",
    problem: "You're watching tutorials but not building anything real. You don't know what to learn, in what order, or how to land your first client.",
    solution: "1:1 mentorship programs, cohort-based courses, and corporate training — designed by someone who has actually done it.",
    benefits: [
      "Personalized learning roadmap",
      "Weekly 1:1 sessions (1 hour)",
      "Real project assignments",
      "Portfolio & resume review",
      "Job/client placement support",
    ],
    deliverables: ["Custom Roadmap", "1:1 Coaching Calls", "Code Reviews", "Career Guidance"],
    timeline: "1–6 months",
    startingAt: "₹8,000/mo",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section id="services-hero" className="relative pt-36 pb-20 overflow-hidden bg-grid">
        <div className="glow-orb glow-orb-violet absolute -top-32 -left-32 w-[500px] h-[500px] opacity-30" />
        <div className="container-cv relative z-10">
          <div className="max-w-3xl">
            <div className="section-label">Services</div>
            <h1 className="font-display text-5xl md:text-7xl font-800 mb-6 leading-tight">
              Every Service Built to
              <br />
              <span className="text-gradient">Generate ROI</span>
            </h1>
            <p className="text-[#9ca3af] text-xl leading-relaxed max-w-xl">
              We don&apos;t sell services — we deliver outcomes. Every engagement is tied
              to a business result that you can measure and grow.
            </p>
          </div>
        </div>
      </section>

      {/* Service nav */}
      <div className="sticky top-[60px] z-50 bg-[#080810]/90 backdrop-blur-xl border-b border-[#1c1c2e]">
        <div className="container-cv overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#9ca3af] hover:text-white hover:bg-violet-500/10 transition-all"
              >
                {s.icon} {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="py-8">
        {services.map((service, idx) => (
          <section
            key={service.id}
            id={service.id}
            className={`section-padding ${idx % 2 === 1 ? "bg-[#0d0d16]" : ""}`}
          >
            <div className="container-cv">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left */}
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center text-3xl">
                      {service.icon}
                    </div>
                    {service.badge && (
                      <span className={`badge ${service.badgeColor}`}>{service.badge}</span>
                    )}
                  </div>

                  <div className="section-label">{service.title}</div>
                  <h2 className="font-display text-4xl font-800 mb-3 mt-2">{service.subtitle}</h2>

                  {/* Problem */}
                  <div className="mb-6 p-5 rounded-xl bg-red-950/20 border border-red-900/30">
                    <div className="text-red-400 text-xs font-bold uppercase tracking-widest mb-2">The Problem</div>
                    <p className="text-[#d1d5db] text-sm leading-relaxed">{service.problem}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6 p-5 rounded-xl bg-violet-950/20 border border-violet-900/30">
                    <div className="text-violet-400 text-xs font-bold uppercase tracking-widest mb-2">Our Solution</div>
                    <p className="text-[#d1d5db] text-sm leading-relaxed">{service.solution}</p>
                  </div>

                  <Link href="/contact" id={`service-cta-${service.id}`} className="btn-primary">
                    Get Started — {service.title}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>

                {/* Right — Benefits + Details */}
                <div className={`card-glass p-8 rounded-2xl ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="font-display font-700 text-lg mb-5 text-white">
                    What You Get
                  </h3>

                  {/* Benefits */}
                  <ul className="flex flex-col gap-3 mb-8">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm text-[#d1d5db]">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5"/>
                          </svg>
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* Deliverables */}
                  <div className="mb-6">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-3">Deliverables</div>
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((d) => (
                        <span key={d} className="badge badge-violet text-xs">{d}</span>
                      ))}
                    </div>
                  </div>

                  {/* Timeline + Pricing */}
                  <div className="divider mb-5" />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-1">Timeline</div>
                      <div className="font-display font-700 text-white">{service.timeline}</div>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-1">Starting At</div>
                      <div className="font-display font-700 text-gradient">{service.startingAt}</div>
                    </div>
                  </div>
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
