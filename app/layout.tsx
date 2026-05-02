import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CodexVirat — Build. Ship. Dominate.",
    template: "%s | CodexVirat",
  },
  description:
    "CodexVirat is a premium tech brand delivering cutting-edge web development, AI tools, SaaS solutions, and digital transformation for startups, developers, and enterprises.",
  keywords: [
    "CodexVirat",
    "web development",
    "AI tools",
    "SaaS",
    "digital solutions",
    "startup tech partner",
    "full stack development",
    "coding agency India",
  ],
  authors: [{ name: "CodexVirat" }],
  creator: "CodexVirat",
  metadataBase: new URL("https://codexvirat.com"),
  openGraph: {
    title: "CodexVirat — Build. Ship. Dominate.",
    description:
      "Premium web development, AI tools, and digital solutions for founders, startups, and enterprises.",
    url: "https://codexvirat.com",
    siteName: "CodexVirat",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodexVirat — Build. Ship. Dominate.",
    description:
      "Premium web development, AI tools, and digital solutions.",
    creator: "@codexvirat",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#080810] text-[#f0f0f8] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
