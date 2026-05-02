import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "../components/CtaBanner";

export const metadata: Metadata = {
  title: "Products & Tools — CodexVirat",
  description:
    "Premium digital products by CodexVirat: CodexUI Kit, AI Workflow Builder, DevLaunch Kit, and SEO Audit Pro. Tools built to make you ship faster and grow smarter.",
};

const products = [
  {
    id: "codexui",
    icon: "🎨",
    badge: "UI Kit",
    badgeColor: "badge-violet",
    title: "CodexUI Kit",
    tagline: "Build beautiful UIs in hours, not weeks.",
    description:
      "A premium component library built for developers who care about design. 200+ battle-tested React components, TypeScript-first, dark & light modes, and full Figma source files included.",
    features: [
      "200+ React + TypeScript components",
      "Dark & light mode out of the box",
      "Full Figma source files",
      "Tailwind CSS v4 compatible",
      "Accessible (WCAG 2.1 AA)",
      "Regular updates & new components",
    ],
    useCases: ["SaaS Dashboards", "Marketing Sites", "Admin Panels", "Mobile Apps"],
    price: "₹2,999",
    priceNote: "One-time purchase. Lifetime updates.",
    gradient: "from-violet-600 via-purple-700 to-fuchsia-800",
    cta: "Buy CodexUI Kit",
    href: "/contact?product=codexui",
    status: "Available Now",
    statusColor: "bg-emerald-500",
  },
  {
    id: "ai-workflow",
    icon: "🤖",
    badge: "SaaS Tool",
    badgeColor: "badge-cyan",
    title: "AI Workflow Builder",
    tagline: "Automate anything. No-code. No limits.",
    description:
      "Drag-and-drop AI automation for businesses. Connect GPT-4, Webhooks, Google Sheets, Notion, Slack, and 50+ tools. Build workflows in 10 minutes. Deploy instantly.",
    features: [
      "50+ native integrations",
      "GPT-4, Claude & Gemini support",
      "Visual drag-and-drop builder",
      "Unlimited workflow runs",
      "Team collaboration features",
      "Audit logs & versioning",
    ],
    useCases: ["Lead Nurturing", "Content Generation", "Customer Support", "Data Processing"],
    price: "₹999/month",
    priceNote: "Or ₹9,999/year (save 2 months). Free trial available.",
    gradient: "from-cyan-600 via-blue-700 to-indigo-800",
    cta: "Start Free Trial",
    href: "/contact?product=ai-workflow",
    status: "Beta — Join Waitlist",
    statusColor: "bg-yellow-500",
  },
  {
    id: "devlaunch",
    icon: "🚀",
    badge: "Boilerplate",
    badgeColor: "badge-green",
    title: "DevLaunch Kit",
    tagline: "The SaaS starter that saves you 3 months.",
    description:
      "Production-ready Next.js 16 boilerplate with everything wired up: Supabase auth, Stripe billing, AI integration, dashboard UI, and one-click Vercel deployment. Stop rebuilding infrastructure. Start building features.",
    features: [
      "Next.js 16 + TypeScript",
      "Supabase auth (email, Google, GitHub)",
      "Stripe subscriptions & billing portal",
      "AI chat integration (GPT-4 ready)",
      "Admin dashboard UI",
      "One-click Vercel deployment",
      "MIT License — use in commercial projects",
    ],
    useCases: ["SaaS MVPs", "Internal Tools", "API Products", "Micro-SaaS"],
    price: "₹4,999",
    priceNote: "One-time. Full source code. MIT License.",
    gradient: "from-emerald-600 via-teal-700 to-cyan-800",
    cta: "Get DevLaunch Kit",
    href: "/contact?product=devlaunch",
    status: "Available Now",
    statusColor: "bg-emerald-500",
  },
  {
    id: "seo-audit",
    icon: "🔍",
    badge: "Tool",
    badgeColor: "badge-violet",
    title: "SEO Audit Pro",
    tagline: "Know exactly what's killing your rankings.",
    description:
      "A powerful SEO audit tool that gives you a prioritized, actionable report in 60 seconds. No more vague suggestions — just a clear list of fixes ranked by impact.",
    features: [
      "Technical SEO analysis",
      "Core Web Vitals scoring",
      "Competitor gap analysis",
      "Backlink health check",
      "Content opportunity finder",
      "PDF export with fix roadmap",
    ],
    useCases: ["Agency Audits", "Freelancers", "Startups", "E-Commerce"],
    price: "₹499/report",
    priceNote: "Or ₹2,999/month for unlimited audits.",
    gradient: "from-orange-600 via-rose-700 to-pink-800",
    cta: "Run a Free Audit",
    href: "/contact?product=seo-audit",
    status: "Coming Soon",
    statusColor: "bg-violet-500",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section id="products-hero" className="relative pt-36 pb-20 overflow-hidden bg-grid">
        <div className="glow-orb glow-orb-cyan absolute -top-32 -right-32 w-[500px] h-[500px] opacity-30" />
        <div className="container-cv relative z-10 text-center">
          <div className="section-label mx-auto">Products & Tools</div>
          <h1 className="font-display text-5xl md:text-7xl font-800 mb-6 leading-tight">
            Tools That Pay for
            <br />
            <span className="text-gradient">Themselves</span>
          </h1>
          <p className="text-[#9ca3af] text-xl max-w-xl mx-auto leading-relaxed">
            Every product we build solves a real problem for real builders.
            No fluff. No feature bloat. Just leverage.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-12">
        <div className="container-cv flex flex-col gap-24">
          {products.map((product, idx) => (
            <div key={product.id} id={product.id} className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Visual */}
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className={`relative rounded-3xl overflow-hidden h-80 md:h-96 bg-gradient-to-br ${product.gradient}`}>
                  <div className="absolute inset-0 bg-dots opacity-20" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="text-7xl">{product.icon}</div>
                    <div className="font-display text-3xl font-800 text-white">{product.title}</div>
                    <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className={`w-2 h-2 rounded-full ${product.statusColor} animate-pulse`} />
                      <span className="text-white text-sm font-medium">{product.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`badge ${product.badgeColor}`}>{product.badge}</span>
                </div>
                <h2 className="font-display text-4xl font-800 mb-2">{product.title}</h2>
                <p className="text-cyan-400 text-lg font-medium mb-4">{product.tagline}</p>
                <p className="text-[#9ca3af] leading-relaxed mb-7">{product.description}</p>

                {/* Features */}
                <div className="mb-7">
                  <h3 className="font-display font-700 text-sm uppercase tracking-widest text-[#6b7280] mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#d1d5db]">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5"/>
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Use cases */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {product.useCases.map((u) => (
                    <span key={u} className="badge badge-violet text-xs">{u}</span>
                  ))}
                </div>

                {/* Pricing */}
                <div className="flex items-end gap-3 mb-2">
                  <span className="font-display text-3xl font-800 text-gradient">{product.price}</span>
                </div>
                <p className="text-[#6b7280] text-sm mb-6">{product.priceNote}</p>

                <Link href={product.href} id={`product-cta-${product.id}`} className="btn-primary">
                  {product.cta}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
