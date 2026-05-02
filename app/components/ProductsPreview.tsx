import Link from "next/link";

const products = [
  {
    id: "product-codexui",
    icon: "🎨",
    badge: "UI Kit",
    title: "CodexUI Kit",
    tagline: "Build beautiful UIs in hours, not weeks.",
    description:
      "200+ premium React components with dark/light modes, TypeScript support, and full Figma source files. Ship faster, look better.",
    stats: [
      { value: "200+", label: "Components" },
      { value: "5★", label: "Rating" },
      { value: "2K+", label: "Users" },
    ],
    price: "₹2,999",
    href: "/products#codexui",
    gradient: "from-violet-600 to-purple-800",
  },
  {
    id: "product-ai-workflow",
    icon: "🤖",
    badge: "SaaS Tool",
    title: "AI Workflow Builder",
    tagline: "Automate anything. No-code. No limits.",
    description:
      "Drag-and-drop AI workflow builder. Connect GPT-4, Webhooks, databases, and APIs. Deploy automations in 10 minutes.",
    stats: [
      { value: "50+", label: "Integrations" },
      { value: "10min", label: "Setup" },
      { value: "∞", label: "Runs/month" },
    ],
    price: "₹999/mo",
    href: "/products#ai-workflow",
    gradient: "from-cyan-600 to-blue-800",
  },
  {
    id: "product-devlaunch",
    icon: "🚀",
    badge: "Boilerplate",
    title: "DevLaunch Kit",
    tagline: "The SaaS starter that saves you 3 months.",
    description:
      "Next.js 16 + Supabase + Stripe + Auth + AI — all wired up and production-ready. Start building features, not infrastructure.",
    stats: [
      { value: "3 months", label: "Time Saved" },
      { value: "Next.js 16", label: "Stack" },
      { value: "MIT", label: "License" },
    ],
    price: "₹4,999",
    href: "/products#devlaunch",
    gradient: "from-emerald-600 to-teal-800",
  },
];

export default function ProductsPreview() {
  return (
    <section id="products-preview" className="section-padding bg-[#0d0d16]">
      <div className="container-cv">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="section-label">Products & Tools</div>
            <h2 className="font-display text-4xl md:text-5xl font-800">
              Tools That Pay for{" "}
              <span className="text-gradient">Themselves</span>
            </h2>
          </div>
          <Link href="/products" id="products-view-all" className="btn-secondary btn-sm whitespace-nowrap">
            Explore All Products →
          </Link>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} id={product.id} className="card-glass p-6 flex flex-col group">
              {/* Card header with gradient */}
              <div className={`h-40 rounded-xl bg-gradient-to-br ${product.gradient} opacity-80 mb-6 flex items-center justify-center text-5xl`}>
                {product.icon}
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="badge badge-violet text-xs">{product.badge}</span>
                <span className="font-display font-800 text-violet-400 text-sm">{product.price}</span>
              </div>

              <h3 className="font-display text-xl font-700 mb-1">{product.title}</h3>
              <p className="text-cyan-400 text-sm font-medium mb-3">{product.tagline}</p>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-6 flex-1">{product.description}</p>

              {/* Mini stats */}
              <div className="grid grid-cols-3 gap-3 mb-6 p-3 rounded-lg bg-[#0d0d16] border border-[#1c1c2e]">
                {product.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display font-700 text-white text-sm">{stat.value}</div>
                    <div className="text-[#6b7280] text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Link href={product.href} className="btn-primary justify-center">
                Get This Tool
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
