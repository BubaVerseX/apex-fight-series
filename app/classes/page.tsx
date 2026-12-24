import type { Metadata } from "next";
import ClassesContent from "@/components/pages/ClassesContent";
import { siteConfig } from "@/lib/site-config";

const description = `${siteConfig.disciplines.map((d) => d.name.en).join(", ")} at ${siteConfig.name}, Saburtalo, Tbilisi. All levels welcome.`;

export const metadata: Metadata = {
  title: "Classes — Boxing, MMA, Kickboxing, Muay Thai, Wrestling, Jiu-Jitsu, Grappling",
  description,
  alternates: { canonical: "/classes" },
  openGraph: { title: `Classes | ${siteConfig.name}`, description, url: "/classes" },
};

export default function ClassesPage() {
  return <ClassesContent />;
}
