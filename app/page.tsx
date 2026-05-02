import type { Metadata } from "next";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import ServicesPreview from "./components/ServicesPreview";
import ProductsPreview from "./components/ProductsPreview";
import CaseStudiesPreview from "./components/CaseStudiesPreview";
import TestimonialsSection from "./components/TestimonialsSection";
import CtaBanner from "./components/CtaBanner";

export const metadata: Metadata = {
  title: "CodexVirat — Build. Ship. Dominate.",
  description:
    "CodexVirat delivers premium web development, AI integration, and SaaS solutions for startups and enterprises. Turn your boldest ideas into revenue-generating digital products.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <ProductsPreview />
      <CaseStudiesPreview />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
