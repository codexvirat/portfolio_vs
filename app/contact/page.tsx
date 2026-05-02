import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — CodexVirat",
  description:
    "Ready to build something great? Get in touch with CodexVirat for web development, AI integration, SaaS development, or digital marketing. Free strategy session available.",
};

const contactInfo = [
  {
    icon: "📧",
    label: "Email Us",
    value: "hello@codexvirat.com",
    href: "mailto:hello@codexvirat.com",
    sublabel: "Reply within 24 hours",
  },
  {
    icon: "💬",
    label: "WhatsApp",
    value: "+91 98765 43210",
    href: "https://wa.me/919876543210?text=Hi%20CodexVirat%2C%20I%27d%20like%20to%20discuss%20a%20project",
    sublabel: "Quick response for urgent queries",
  },
  {
    icon: "📅",
    label: "Book a Call",
    value: "Free 30-min strategy session",
    href: "/contact#contact-form",
    sublabel: "Pick a time that works for you",
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A landing page or marketing site: 1–2 weeks. A full web app: 4–8 weeks. A complete SaaS product: 4–12 weeks. We give you a firm timeline before any work starts.",
  },
  {
    q: "Do you offer fixed-price projects?",
    a: "Yes, most of our projects are fixed-price after a scoping session. No surprise invoices. No scope creep games. What we quote is what you pay.",
  },
  {
    q: "What if I just have an idea, not a spec?",
    a: "Perfect — that's where most of our best clients start. Our discovery session helps us turn your idea into a concrete product specification.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Absolutely. We frequently embed with existing dev teams as a specialized partner. We adapt to your stack and workflow.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section id="contact-hero" className="relative pt-36 pb-16 overflow-hidden bg-grid">
        <div className="glow-orb glow-orb-violet absolute -top-32 left-1/4 w-[500px] h-[400px] opacity-25" />
        <div className="container-cv relative z-10">
          <div className="max-w-2xl">
            <div className="section-label">Let&apos;s Talk</div>
            <h1 className="font-display text-5xl md:text-6xl font-800 mb-5 leading-tight">
              Your Next Big Move
              <br />
              <span className="text-gradient">Starts Here.</span>
            </h1>
            <p className="text-[#9ca3af] text-xl leading-relaxed">
              Tell us about your project. We&apos;ll tell you exactly how to make it
              succeed — even if it means telling you what you don&apos;t want to hear.
            </p>
          </div>
        </div>
      </section>

      {/* Main contact area */}
      <section id="contact-main" className="section-padding">
        <div className="container-cv">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left — form */}
            <div>
              <h2 className="font-display text-2xl font-800 mb-2">Send Your Project Brief</h2>
              <p className="text-[#9ca3af] text-sm mb-8">
                Fill this out and we&apos;ll send a personalized response — not a template.
              </p>
              <ContactForm />
            </div>

            {/* Right — info */}
            <div className="flex flex-col gap-8">
              {/* Contact info cards */}
              <div>
                <h2 className="font-display text-2xl font-800 mb-6">Other Ways to Reach Us</h2>
                <div className="flex flex-col gap-4">
                  {contactInfo.map((info) => (
                    <a
                      key={info.label}
                      href={info.href}
                      id={`contact-${info.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className="card-glass p-5 rounded-xl flex items-center gap-4 group hover:border-violet-500/40 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                        {info.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-[#6b7280] mb-0.5">{info.label}</div>
                        <div className="text-white font-semibold text-sm">{info.value}</div>
                        <div className="text-[#6b7280] text-xs">{info.sublabel}</div>
                      </div>
                      <svg className="ml-auto text-[#6b7280] group-hover:text-violet-400 transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Trust signals */}
              <div className="card-glass p-6 rounded-xl">
                <h3 className="font-display font-700 text-base mb-4">Why Clients Choose Us</h3>
                <ul className="flex flex-col gap-3">
                  {[
                    "Free 30-min strategy session — no sales pitch",
                    "Fixed pricing. No surprises.",
                    "Direct communication with the team building your product",
                    "NDAs signed before any discussion",
                    "100% money-back guarantee on discovery sprints",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#d1d5db]">
                      <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Response time */}
              <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <span className="text-emerald-300 text-sm font-medium">
                  We respond to all enquiries within{" "}
                  <span className="font-bold">24 hours</span> — usually within 4 hours during business days.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="contact-faq" className="section-padding bg-[#0d0d16]">
        <div className="container-cv max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label mx-auto">FAQ</div>
            <h2 className="font-display text-3xl font-800">Common Questions</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="card-glass p-6 rounded-xl">
                <h3 className="font-display font-700 text-base mb-3 text-white">{faq.q}</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-[#6b7280] text-sm">
              More questions?{" "}
              <a href="mailto:hello@codexvirat.com" className="text-violet-400 hover:text-violet-300 transition-colors">
                Email us directly →
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
