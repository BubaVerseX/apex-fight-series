"use client";

import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import PageHero from "@/components/ui/PageHero";
import PhoneButtons from "@/components/ui/PhoneButtons";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-apex-red/40 bg-apex-red/10 text-apex-red-bright">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-heading text-xs uppercase tracking-wider text-apex-gray">{label}</p>
        <div className="mt-1 text-white">{children}</div>
      </div>
    </li>
  );
}

export default function ContactContent() {
  const { lang, t } = useLanguage();
  const { instagram, tiktok } = siteConfig.socials;

  return (
    <div>
      <PageHero title={t.contact.pageHeading}>
        <p className="mx-auto mt-5 max-w-2xl text-apex-gray sm:text-lg">{t.contact.pageIntro}</p>
      </PageHero>

      <section className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div>
            <ul className="space-y-6">
              <Row icon={<MapPin className="h-5 w-5" />} label={t.common.addressLabel}>
                <p>{siteConfig.address[lang]}</p>
                <p lang={lang === "en" ? "ka" : "en"} className="text-sm text-apex-gray-dark">
                  {siteConfig.address[lang === "en" ? "ka" : "en"]}
                </p>
              </Row>
              <Row icon={<Phone className="h-5 w-5" />} label={t.common.phoneLabel}>
                {siteConfig.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-11 items-center text-lg hover:text-apex-red-bright">
                    {p.display}
                  </a>
                ))}
              </Row>
              {siteConfig.email && (
                <Row icon={<Mail className="h-5 w-5" />} label={t.contact.emailLabel}>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-apex-red-bright">
                    {siteConfig.email}
                  </a>
                </Row>
              )}
              <Row icon={<Clock className="h-5 w-5" />} label={t.common.hoursLabel}>
                {siteConfig.openingHours ? (
                  siteConfig.openingHours.map((h) => (
                    <p key={h.label.en}>
                      {h.label[lang]}: {h.opens}–{h.closes}
                    </p>
                  ))
                ) : (
                  <p className="text-apex-gray">{t.common.hoursUnknown}</p>
                )}
              </Row>
              <Row icon={<InstagramIcon className="h-5 w-5" />} label={t.contact.instagramLabel}>
                <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-apex-red-bright">
                  {instagram.handle}
                </a>
              </Row>
              <Row icon={<TikTokIcon className="h-5 w-5" />} label={t.contact.tiktokLabel}>
                <a href={tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-apex-red-bright">
                  {tiktok.handle}
                </a>
              </Row>
            </ul>

            <div className="clip-card mt-10 border border-apex-red/40 bg-apex-red/10 p-6 text-center sm:p-8">
              <h2 className="font-display text-2xl text-white sm:text-3xl">{t.contact.directHeading}</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-apex-gray sm:text-base">{t.contact.directBody}</p>
              <PhoneButtons className="mt-6" />
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-heading text-sm uppercase tracking-[0.15em] text-white/80 hover:text-apex-red-bright"
              >
                <InstagramIcon className="h-4 w-4" />
                {t.contact.messageInstagram}
              </a>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="clip-card relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#111] lg:aspect-auto lg:min-h-[520px] lg:flex-1">
              <iframe
                src={siteConfig.map.embedUrl}
                title={t.contact.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.6)_contrast(1.05)]"
              />
            </div>
            <a
              href={siteConfig.map.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-heading text-sm uppercase tracking-[0.15em] text-apex-red-bright hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              {t.common.openInMaps}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
