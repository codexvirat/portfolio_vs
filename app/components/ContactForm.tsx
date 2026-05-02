"use client";

import { useState } from "react";

const serviceOptions = [
  "Web Development",
  "AI Integration",
  "SaaS Development",
  "Digital Marketing",
  "UI/UX Design",
  "Mentorship / Training",
  "Other",
];

const budgetOptions = [
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2L+ (Enterprise)",
  "Flexible / Let's Talk",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  if (submitted) {
    return (
      <div id="contact-success" className="card-glass p-12 text-center rounded-2xl">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-6 text-2xl">
          ✓
        </div>
        <h3 className="font-display text-2xl font-800 mb-3">
          We Got Your Message 🎉
        </h3>
        <p className="text-[#9ca3af] max-w-sm mx-auto">
          Expect a reply within{" "}
          <span className="text-white font-semibold">24 hours</span>. In the
          meantime, check out our{" "}
          <a href="/case-studies" className="text-violet-400 underline">
            case studies
          </a>{" "}
          to see what we&apos;ve built.
        </p>
      </div>
    );
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="card-glass p-8 rounded-2xl flex flex-col gap-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Rahul Gupta"
            className="input-cv"
            aria-label="Full Name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="rahul@startup.com"
            className="input-cv"
            aria-label="Email Address"
          />
        </div>
      </div>

      {/* Company */}
      <div>
        <label htmlFor="contact-company" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
          Company / Project Name
        </label>
        <input
          id="contact-company"
          type="text"
          placeholder="My Startup Inc."
          className="input-cv"
          aria-label="Company or Project Name"
        />
      </div>

      {/* Service + Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-service" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
            Service Interested In *
          </label>
          <select id="contact-service" required className="input-cv" aria-label="Service">
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-budget" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
            Estimated Budget *
          </label>
          <select id="contact-budget" required className="input-cv" aria-label="Budget">
            <option value="">Select budget range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
          Tell Us About Your Project *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="We're building a SaaS for XYZ. We need... Our deadline is..."
          className="input-cv resize-none"
          aria-label="Project description"
        />
      </div>

      {/* Referral source */}
      <div>
        <label htmlFor="contact-source" className="block text-sm font-semibold mb-2 text-[#d1d5db]">
          How Did You Hear About Us?
        </label>
        <select id="contact-source" className="input-cv" aria-label="Referral source">
          <option value="">Select...</option>
          <option>Google Search</option>
          <option>LinkedIn</option>
          <option>Twitter / X</option>
          <option>Referral from a Friend</option>
          <option>YouTube</option>
          <option>Other</option>
        </select>
      </div>

      {/* Submit */}
      <button
        id="contact-submit"
        type="submit"
        disabled={loading}
        className="btn-primary justify-center py-4 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/>
              <path d="M21 12a9 9 0 00-9-9"/>
            </svg>
            Sending...
          </>
        ) : (
          <>
            Send My Project Brief
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </>
        )}
      </button>

      <p className="text-[#6b7280] text-xs text-center">
        🔒 Your data is safe. We never spam or sell your info.
      </p>
    </form>
  );
}
