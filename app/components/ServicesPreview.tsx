import Link from "next/link";

const services = [
  {
    icon: "⚡",
    badge: "Most Popular",
    badgeColor: "badge-violet",
    title: "Web Development",
    description:
      "Blazing-fast, conversion-optimized websites and web apps. We don't do templates — every pixel earns its place.",
    features: ["Next.js & React", "Custom UI/UX", "90+ Lighthouse Score", "SEO-First"],
    href: "/services#web-dev",
    id: "service-web-dev",
  },
  {
    icon: "🤖",
    badge: "Hot",
    badgeColor: "badge-cyan",
    title: "AI Integration",
    description:
      "Embed GPT-4, Claude, and custom AI into your product. Automate, personalize, and outperform your competition.",
    features: ["LLM Integration", "AI Chatbots", "Workflow Automation", "RAG Systems"],
    href: "/services#ai-tools",
    id: "service-ai",
  },
  {
    icon: "🚀",
    badge: "New",
    badgeColor: "badge-green",
    title: "SaaS Development",
    description:
      "From idea to paying customers in 30 days. We architect scalable SaaS products that investors notice.",
    features: ["Auth & Billing", "Multi-tenant", "API Design", "Cloud Deploy"],
    href: "/services#saas",
    id: "service-saas",
  },
  {
    icon: "📈",
    badge: "",
    badgeColor: "",
    title: "Digital Marketing",
    description:
      "Data-driven growth strategies. SEO, performance ads, and content that converts visitors into loyal customers.",
    features: ["SEO & Content", "Paid Ads (Meta/Google)", "Email Funnels", "Analytics"],
    href: "/services#marketing",
    id: "service-marketing",
  },
];

export default function ServicesPreview() {
  return (
    <section id="services-preview" className="section-padding">
      <div className="container-cv">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto">What We Do</div>
          <h2 className="font-display text-4xl md:text-5xl font-800 mb-4">
            Services Built for{" "}
            <span className="text-gradient">Results, Not Receipts</span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-xl mx-auto">
            Every service is engineered to deliver measurable growth. No
            guesswork, no fluff — just ROI.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {services.map((service) => (
            <div key={service.title} id={service.id} className="card-glass p-8 group">
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center text-2xl">
                  {service.icon}
                </div>
                {service.badge && (
                  <span className={`badge ${service.badgeColor}`}>{service.badge}</span>
                )}
              </div>

              <h3 className="font-display text-xl font-700 mb-3 group-hover:text-gradient transition-all">
                {service.title}
              </h3>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((f) => (
                  <span key={f} className="text-xs px-3 py-1 rounded-full bg-[#12121e] border border-[#1c1c2e] text-[#9ca3af]">
                    {f}
                  </span>
                ))}
              </div>

              <Link
                href={service.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors group-hover:gap-3"
              >
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="text-center">
          <Link href="/services" id="services-view-all" className="btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
