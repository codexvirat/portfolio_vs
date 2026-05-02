import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "../components/CtaBanner";

export const metadata: Metadata = {
  title: "About — CodexVirat",
  description:
    "The story behind CodexVirat — a premium tech brand built to give startups and developers the unfair advantage they deserve.",
};

const values = [
  {
    icon: "⚡",
    title: "Speed Without Compromise",
    description:
      "We move fast — but never cut corners. Every sprint delivers production-quality code that scales.",
  },
  {
    icon: "🎯",
    title: "Outcomes Over Outputs",
    description:
      "Lines of code mean nothing. Revenue, users, and growth — that's the only scoreboard we care about.",
  },
  {
    icon: "🔍",
    title: "Radical Transparency",
    description:
      "No jargon. No hiding behind scope. We communicate like partners, not contractors.",
  },
  {
    icon: "🚀",
    title: "Relentlessly Ambitious",
    description:
      "We don't do average. If the bar isn't raised, we raise it ourselves. Mediocrity is not an option.",
  },
  {
    icon: "🤝",
    title: "Client-First Always",
    description:
      "Your success is our reputation. We win when you win — that's not a tagline, it's how we operate.",
  },
  {
    icon: "🧠",
    title: "Always Evolving",
    description:
      "The tech world never stops. Neither do we. Continuous learning is baked into our DNA.",
  },
];

const milestones = [
  { year: "2022", title: "CodexVirat Founded", desc: "Started as a one-person freelancing operation. First client: a local e-commerce brand." },
  { year: "2023", title: "Crossed ₹10L Revenue", desc: "Expanded to a core team of 3. Launched our first SaaS product. 100+ students trained." },
  { year: "2024", title: "AI-First Pivot", desc: "Integrated AI into every service offering. Became the go-to AI integration partner for 10+ startups." },
  { year: "2025", title: "₹2Cr+ Client Growth", desc: "50+ projects shipped. Products launched. CodexUI Kit hit 2,000+ users." },
  { year: "2026", title: "Scaling & Products", desc: "Launching DevLaunch Kit & AI Workflow Builder. Targeting ₹1Cr+ ARR this year." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section id="about-hero" className="relative pt-36 pb-24 overflow-hidden bg-grid">
        <div className="glow-orb glow-orb-violet absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30" />
        <div className="container-cv relative z-10 text-center">
          <div className="section-label mx-auto">Our Story</div>
          <h1 className="font-display text-5xl md:text-7xl font-800 mb-6 leading-tight">
            We Build Like We Own It.
            <br />
            <span className="text-gradient">Because We Do.</span>
          </h1>
          <p className="text-[#9ca3af] text-xl max-w-2xl mx-auto leading-relaxed">
            CodexVirat was born from a simple frustration: great ideas dying because the
            tech wasn&apos;t good enough. We exist to change that.
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section id="founder-story" className="section-padding bg-[#0d0d16]">
        <div className="container-cv">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Avatar */}
            <div className="relative">
              <div className="w-full aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-violet-900 to-cyan-950 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-dots opacity-30" />
                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-5xl font-bold font-display mx-auto mb-6 shadow-2xl shadow-violet-900/50">
                    V
                  </div>
                  <div className="font-display text-2xl font-800 text-white">Virat</div>
                  <div className="text-violet-400 text-sm font-medium mt-1">Founder & CEO, CodexVirat</div>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    <span className="badge badge-violet">Full-Stack Dev</span>
                    <span className="badge badge-cyan">AI Engineer</span>
                    <span className="badge badge-green">Product Strategist</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story */}
            <div>
              <div className="section-label">Founder&apos;s Note</div>
              <h2 className="font-display text-3xl md:text-4xl font-800 mb-6">
                I Was Tired of Watching
                <br />
                <span className="text-gradient">Good Ideas Get Bad Execution.</span>
              </h2>
              <div className="flex flex-col gap-4 text-[#9ca3af] leading-relaxed">
                <p>
                  I started coding at 16 with a ₹15,000 laptop and YouTube tutorials.
                  By 20, I was freelancing. By 22, I&apos;d shipped apps used by thousands of people.
                  But I kept seeing the same problem — founders with brilliant visions, stuck with
                  teams that couldn&apos;t execute.
                </p>
                <p>
                  CodexVirat was built to be the team you wish you had from day one.
                  Not just coders — but strategic partners who think about your growth,
                  your users, and your revenue at every step.
                </p>
                <p>
                  We&apos;re not the cheapest option. We&apos;re not trying to be.
                  We&apos;re the option that <span className="text-white font-semibold">actually works.</span>
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                <Link href="/contact" id="about-founder-cta" className="btn-primary">
                  Work With Us
                </Link>
                <Link href="/case-studies" className="btn-secondary">
                  See Our Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section id="mission-vision" className="section-padding">
        <div className="container-cv">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: "🎯",
                label: "Mission",
                title: "Make great tech accessible.",
                desc: "Remove the barrier between a great idea and a great product. Every founder deserves a team that executes at the highest level.",
              },
              {
                icon: "🔭",
                label: "Vision",
                title: "Build 100 profitable products by 2027.",
                desc: "We're on a mission to help 100 founders and companies build, launch, and scale digital products that generate real revenue.",
              },
              {
                icon: "💡",
                label: "Philosophy",
                title: "Execution > Everything.",
                desc: "Ideas are abundant. Execution is rare. We obsess over shipping fast, iterating faster, and staying ahead of the curve.",
              },
            ].map((item) => (
              <div key={item.label} className="card-glass p-8 text-center group">
                <div className="text-4xl mb-4">{item.icon}</div>
                <span className="section-label text-xs">{item.label}</span>
                <h3 className="font-display text-xl font-700 mt-2 mb-3">{item.title}</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Values grid */}
          <div className="text-center mb-12">
            <div className="section-label mx-auto">Core Values</div>
            <h2 className="font-display text-4xl font-800">
              How We <span className="text-gradient">Think & Work</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <div key={i} className="card-glass p-6 group">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-display font-700 text-lg mb-2 group-hover:text-gradient transition-all">{v.title}</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="section-padding bg-[#0d0d16]">
        <div className="container-cv">
          <div className="text-center mb-16">
            <div className="section-label mx-auto">Our Journey</div>
            <h2 className="font-display text-4xl font-800">
              From <span className="text-gradient">Zero to Unstoppable</span>
            </h2>
          </div>
          <div className="relative max-w-2xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-cyan-500/40 to-transparent" />

            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center font-display font-800 text-xs text-white shadow-lg shadow-violet-900/40 group-hover:scale-110 transition-transform">
                      {m.year}
                    </div>
                  </div>
                  <div className="card-glass p-5 rounded-xl flex-1">
                    <h3 className="font-display font-700 text-base mb-1">{m.title}</h3>
                    <p className="text-[#9ca3af] text-sm">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
