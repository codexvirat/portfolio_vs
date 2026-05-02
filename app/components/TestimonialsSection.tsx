const testimonials = [
  {
    id: "testimonial-1",
    name: "Rohan Sharma",
    role: "Founder, PayEase",
    avatar: "RS",
    avatarGradient: "from-violet-500 to-purple-700",
    rating: 5,
    text: "CodexVirat didn't just build our product — they thought like co-founders. We went from idea to ₹4L MRR in 3 months. Worth every rupee, and then some.",
  },
  {
    id: "testimonial-2",
    name: "Priya Nair",
    role: "EdTech Entrepreneur",
    avatar: "PN",
    avatarGradient: "from-cyan-500 to-blue-700",
    rating: 5,
    text: "Our course platform was outdated and hemorrhaging users. CodexVirat rebuilt it from scratch in 45 days. 3x completion rates. My students are happy. I'm ecstatic.",
  },
  {
    id: "testimonial-3",
    name: "Vikram Mehta",
    role: "CTO, NexGen Labs",
    avatar: "VM",
    avatarGradient: "from-emerald-500 to-teal-700",
    rating: 5,
    text: "The AI integration work CodexVirat did for our platform saved us 200+ hours per month in manual processes. This team knows their stuff and delivers on promises.",
  },
  {
    id: "testimonial-4",
    name: "Sneha Reddy",
    role: "D2C Brand Owner",
    avatar: "SR",
    avatarGradient: "from-orange-500 to-rose-700",
    rating: 5,
    text: "I was skeptical about spending on a premium team. The 340% ROAS we saw in 60 days changed my mind permanently. CodexVirat isn't a cost — they're an investment.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding bg-[#0d0d16]">
      <div className="container-cv">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto">Testimonials</div>
          <h2 className="font-display text-4xl md:text-5xl font-800 mb-4">
            Don&apos;t Take{" "}
            <span className="text-gradient">Our Word for It</span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-md mx-auto">
            Hear from founders and teams who bet on us — and won.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} id={t.id} className="card-glass p-7 group">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#d1d5db] text-base leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center text-white text-xs font-bold font-mono`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-[#6b7280] text-xs">{t.role}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs text-emerald-400 font-medium px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    Verified Client
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust note */}
        <div className="text-center mt-10">
          <p className="text-[#6b7280] text-sm">
            Join <span className="text-white font-semibold">50+ businesses</span> that trust CodexVirat to build their digital future.
          </p>
        </div>
      </div>
    </section>
  );
}
