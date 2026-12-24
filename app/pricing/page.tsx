import type { Metadata } from "next";
import PricingContent from "@/components/pages/PricingContent";
import { siteConfig } from "@/lib/site-config";

const description = `Membership, group classes and individual training at ${siteConfig.name} in Saburtalo, Tbilisi. Call ${siteConfig.phones[0].display} for current prices.`;

export const metadata: Metadata = {
  title: "Membership & Pricing",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: `Membership & Pricing | ${siteConfig.name}`, description, url: "/pricing" },
};

export default function PricingPage() {
  return <PricingContent />;
}
