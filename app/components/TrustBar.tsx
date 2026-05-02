const stats = [
  { value: "500+", label: "Students & Developers Trained" },
  { value: "50+", label: "Projects Shipped" },
  { value: "₹2Cr+", label: "Revenue Generated for Clients" },
  { value: "4.9★", label: "Average Client Rating" },
  { value: "30 Days", label: "Average SaaS Launch Time" },
  { value: "99.9%", label: "Uptime Guaranteed" },
];

const logos = [
  { name: "Next.js", abbr: "N" },
  { name: "OpenAI", abbr: "AI" },
  { name: "Vercel", abbr: "▲" },
  { name: "Stripe", abbr: "S" },
  { name: "Supabase", abbr: "SB" },
  { name: "AWS", abbr: "AWS" },
];

export default function TrustBar() {
  return (
    <section id="trust-bar" className="section-padding border-t border-b border-[#1c1c2e] bg-[#0d0d16]">
      <div className="container-cv">
        {/* Headline */}
        <p className="text-center text-[#6b7280] text-sm font-medium uppercase tracking-widest mb-12">
          Trusted by founders, startups & developers
        </p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="font-display text-2xl md:text-3xl font-800 text-gradient mb-1 group-hover:scale-110 transition-transform duration-200 inline-block">
                {stat.value}
              </div>
              <div className="text-[#6b7280] text-xs leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-12" />

        {/* Tech logos / partner icons */}
        <p className="text-center text-[#6b7280] text-xs uppercase tracking-widest mb-8">
          Built with the best stack
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#12121e] border border-[#1c1c2e] hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300 group"
            >
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold font-mono">
                {logo.abbr}
              </div>
              <span className="text-[#9ca3af] text-sm font-medium group-hover:text-white transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
