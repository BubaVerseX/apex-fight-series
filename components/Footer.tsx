"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import { NAV_ITEMS } from "@/lib/nav";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";

export default function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-apex-black-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={36} height={36} className="h-8 w-8 object-contain" />
              <span className="font-display text-lg tracking-wide text-white">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 font-heading text-sm uppercase tracking-[0.12em] text-apex-gray">
              {siteConfig.slogans.primary[lang]}
            </p>
            <p className="mt-2 text-xs text-apex-gray-dark">{siteConfig.opened.label[lang]}</p>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-white">{t.footer.quickLinks}</h3>
            <ul className="mt-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-apex-gray transition-colors hover:text-apex-red-bright"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-white">{t.footer.contactHeading}</h3>
            <ul className="mt-4 space-y-3 text-sm text-apex-gray">
              <li>
                <a
                  href={siteConfig.map.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-10 items-start gap-2 py-1 hover:text-apex-red-bright"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-apex-red" />
                  <span>{siteConfig.address[lang]}</span>
                </a>
              </li>
              {siteConfig.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex min-h-10 items-center gap-2 text-base text-white hover:text-apex-red-bright">
                    <Phone className="h-4 w-4 shrink-0 text-apex-red" />
                    {p.display}
                  </a>
                </li>
              ))}
              {siteConfig.email && (
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-apex-red-bright">
                    <Mail className="h-4 w-4 shrink-0 text-apex-red" />
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-apex-red" />
                <span>
                  {siteConfig.openingHours
                    ? siteConfig.openingHours.map((h) => `${h.label[lang]} ${h.opens}–${h.closes}`).join(" · ")
                    : t.common.hoursUnknown}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-white">{t.footer.followHeading}</h3>
            <ul className="mt-3">
              <li>
                <a
                  href={siteConfig.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-apex-gray transition-colors hover:text-apex-red-bright"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Instagram {siteConfig.socials.instagram.handle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm text-apex-gray transition-colors hover:text-apex-red-bright"
                >
                  <TikTokIcon className="h-4 w-4" />
                  TikTok {siteConfig.socials.tiktok.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-apex-gray-dark sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.name} · {siteConfig.brand}. {t.footer.rights}
          </p>
          <p className="font-heading uppercase tracking-[0.15em]">{siteConfig.slogans.secondary[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
