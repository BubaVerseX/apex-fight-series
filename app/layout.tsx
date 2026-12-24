import type { Metadata, Viewport } from "next";
import { Anton, Oswald, Inter, Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HexGridBackground from "@/components/effects/HexGridBackground";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Oswald, Inter and Noto Sans Georgian are variable fonts: one file per
// subset covers every weight, instead of one file per weight.
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Anton/Oswald/Inter have no Georgian glyphs — this covers `:lang(ka)` text
// (see globals.css). Not preloaded: English visitors never need it.
const notoGeorgian = Noto_Sans_Georgian({
  variable: "--font-noto-georgian",
  subsets: ["georgian"],
  display: "swap",
  preload: false,
});

const disciplineList = siteConfig.disciplines.map((d) => d.name.en).join(", ");
const title = `${siteConfig.name} | MMA, Boxing & Martial Arts Gym in Saburtalo, Tbilisi`;
const description = `${siteConfig.name} (${siteConfig.brand}) — ${siteConfig.address.en}. ${disciplineList}. ${siteConfig.slogans.secondary.en}. Call ${siteConfig.phones[0].display}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  keywords: [
    siteConfig.name,
    siteConfig.brand,
    "MMA Tbilisi",
    "Boxing Tbilisi",
    "Kickboxing Tbilisi",
    "Muay Thai Tbilisi",
    "Freestyle Wrestling Tbilisi",
    "Jiu-Jitsu Tbilisi",
    "Grappling Tbilisi",
    "Saburtalo gym",
    "fight gym Georgia",
    "მმა თბილისი",
    "ბოქსი საბურთალო",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteConfig.name }],
    locale: "en_US",
    alternateLocale: ["ka_GE"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsClub",
  "@id": `${siteConfig.url}/#club`,
  name: siteConfig.name,
  alternateName: [siteConfig.brand, "APEX"],
  slogan: siteConfig.slogans.primary.en,
  description: siteConfig.about.body.en,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/og-image.png`,
  foundingDate: siteConfig.opened.iso,
  telephone: siteConfig.phones[0].tel,
  ...(siteConfig.email ? { email: siteConfig.email } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.country,
  },
  hasMap: siteConfig.map.linkUrl,
  contactPoint: siteConfig.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "customer service",
    availableLanguage: ["Georgian", "English"],
  })),
  sameAs: [siteConfig.socials.instagram.url, siteConfig.socials.tiktok.url],
  sport: siteConfig.disciplines.map((d) => d.name.en),
  ...(siteConfig.openingHours
    ? {
        openingHoursSpecification: siteConfig.openingHours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${oswald.variable} ${inter.variable} ${notoGeorgian.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-apex-black font-body text-apex-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <HexGridBackground />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 overflow-x-clip pt-16">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
