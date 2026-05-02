import Link from "next/link";

export default function CtaBanner() {
  return (
    <section id="cta-banner" className="section-padding">
      <div className="container-cv">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900 via-violet-800 to-cyan-900 opacity-90" />
          <div className="absolute inset-0 bg-dots opacity-20" />

          {/* Glow orbs */}
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-cyan-500/20 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Limited Spots Available — May 2026
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-800 text-white mb-6 leading-tight">
              Stop Waiting.
              <br />
              <span className="text-cyan-300">Your Competitor Isn&apos;t.</span>
            </h2>

            <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
              Every day without the right digital product is revenue you&apos;re
              leaving on the table. Let&apos;s fix that — starting today.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-10">
              <Link href="/contact" id="cta-banner-primary" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-900 font-bold rounded-xl hover:bg-violet-50 transition-all duration-200 hover:-translate-y-1 shadow-xl">
                Book a Free Strategy Call
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link href="/case-studies" id="cta-banner-secondary" className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white border border-white/30 font-semibold rounded-xl hover:bg-white/10 transition-all duration-200 hover:-translate-y-1">
                See Results First
              </Link>
            </div>

            {/* Micro-trust */}
            <div className="flex flex-wrap justify-center gap-6 text-white/60 text-sm">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                No contracts
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                Free discovery call
              </span>
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                Response within 24hrs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
