import type { Metadata } from "next";
import ContactContent from "@/components/pages/ContactContent";
import { siteConfig } from "@/lib/site-config";

const description = `${siteConfig.name}: ${siteConfig.address.en}. Phone ${siteConfig.phones.map((p) => p.display).join(" / ")}. Instagram & TikTok ${siteConfig.socials.instagram.handle}.`;

export const metadata: Metadata = {
  title: "Contact & Location",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${siteConfig.name}`, description, url: "/contact" },
};

export default function ContactPage() {
  return <ContactContent />;
}
