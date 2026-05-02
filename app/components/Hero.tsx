import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid"
    >
      {/* Glow orbs */}
      <div className="glow-orb glow-orb-violet absolute -top-32 -left-32 w-[600px] h-[600px] opacity-60" />
      <div className="glow-orb glow-orb-cyan absolute bottom-0 -right-32 w-[500px] h-[500px] opacity-40" />
      <div className="glow-orb glow-orb-violet absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-20" />

      <div className="container-cv relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div>
            <div className="section-label animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Premium Tech Solutions
            </div>

            <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-800 leading-[1.08] tracking-tight mb-6 animate-fade-up delay-100">
              Build.{" "}
              <span className="text-gradient">Ship.</span>
              <br />
              Dominate.
            </h1>

            <p className="text-[#9ca3af] text-lg md:text-xl leading-relaxed max-w-lg mb-8 animate-fade-up delay-200">
              CodexVirat turns your boldest ideas into real digital products —
              faster than you thought possible. Web apps, AI tools, SaaS
              platforms. We don&apos;t build websites. We build growth engines.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12 animate-fade-up delay-300">
              <Link href="/contact" id="hero-cta-primary" className="btn-primary">
                Start Your Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link href="/case-studies" id="hero-cta-secondary" className="btn-secondary">
                See Our Work
              </Link>
            </div>

            {/* Floating stat pills */}
            <div className="flex flex-wrap gap-3 animate-fade-up delay-400">
              {[
                { value: "500+", label: "Students Trained" },
                { value: "50+", label: "Projects Shipped" },
                { value: "₹2Cr+", label: "Client Growth" },
                { value: "4.9★", label: "Client Rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0d0d16] border border-[#1c1c2e] text-sm"
                >
                  <span className="font-display font-700 text-white">{stat.value}</span>
                  <span className="text-[#6b7280]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Code terminal card */}
          <div className="relative animate-fade-up delay-300">
            <div className="animate-float">
              {/* Terminal window */}
              <div className="card-glass rounded-2xl overflow-hidden shadow-2xl shadow-violet-950/50">
                {/* Title bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#0d0d16] border-b border-[#1c1c2e]">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-3 text-xs text-[#6b7280] font-mono">codexvirat ~ build.sh</span>
                </div>

                {/* Code body */}
                <div className="p-6 font-mono text-sm leading-7">
                  <div>
                    <span className="text-violet-400">$</span>{" "}
                    <span className="text-cyan-400">npx</span>{" "}
                    <span className="text-white">codexvirat init my-saas</span>
                  </div>
                  <div className="text-[#6b7280] mt-1">
                    ✔ Bootstrapping premium stack...
                  </div>
                  <div className="text-[#6b7280]">✔ Configuring AI modules...</div>
                  <div className="text-[#6b7280]">✔ Adding payment layer...</div>
                  <div className="text-[#6b7280]">✔ Deploying to edge network...</div>
                  <div className="mt-2">
                    <span className="text-emerald-400">✓</span>{" "}
                    <span className="text-white">Your SaaS is live in</span>{" "}
                    <span className="text-cyan-400 font-bold">30 days.</span>
                  </div>
                  <div className="mt-1">
                    <span className="text-violet-400">$</span>{" "}
                    <span className="text-white/70">
                      Revenue unlocked{" "}
                      <span className="inline-block w-2 h-4 bg-violet-400 animate-pulse ml-0.5 align-middle" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-violet-600 to-violet-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-violet-900/40 animate-pulse-glow">
                🚀 3 Spots Open
              </div>
              <div className="absolute -bottom-4 -left-4 card-glass px-4 py-3 rounded-xl text-sm font-medium shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">A</div>
                  <div>
                    <div className="text-white text-xs font-semibold">Ananya M.</div>
                    <div className="text-emerald-400 text-xs">↑ 340% revenue in 60 days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade delay-500">
          <span className="text-xs text-[#6b7280] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-violet-500/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
