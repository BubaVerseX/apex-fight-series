import type { Metadata } from "next";
import AboutContent from "@/components/pages/AboutContent";
import { siteConfig } from "@/lib/site-config";

const description = `${siteConfig.about.body.en} Coaches and fighters of ${siteConfig.name}, Tbilisi.`;

export const metadata: Metadata = {
  title: "About — Coaches & Fighters",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${siteConfig.name}`, description, url: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
