"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import AngularButton from "@/components/ui/AngularButton";
import PageHero from "@/components/ui/PageHero";
import PhoneButtons from "@/components/ui/PhoneButtons";
import InstagramIcon from "@/components/icons/InstagramIcon";

export default function PricingContent() {
  const { lang, t } = useLanguage();
  const tiers = siteConfig.pricing;

  return (
    <div>
      <PageHero title={t.pricing.pageHeading}>
        <p className="mx-auto mt-5 max-w-2xl text-apex-gray sm:text-lg">{t.pricing.pageIntro}</p>
      </PageHero>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {tiers && tiers.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {tiers.map((tier) => (
                <div
                  key={tier.name.en}
                  className={`clip-card relative flex flex-col border bg-[#111] p-8 ${
                    tier.featured ? "border-apex-red lg:-translate-y-4" : "border-white/10"
                  }`}
                >
                  <h2 className="font-heading text-2xl uppercase tracking-wide text-white">{tier.name[lang]}</h2>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-5xl text-apex-red-bright">{tier.price}</span>
                    <span className="text-sm text-apex-gray">{tier.period[lang]}</span>
                  </div>
                  <ul className="mt-7 flex-1 space-y-3">
                    {tier.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2.5 text-sm text-apex-gray">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-apex-red-bright" />
                        <span>{f[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <AngularButton href="/contact" variant={tier.featured ? "primary" : "outline"} className="mt-8 w-full">
                    {t.pricing.choosePlan}
                  </AngularButton>
                </div>
              ))}
            </div>
          ) : (
            <div className="clip-card mx-auto max-w-3xl border border-white/10 bg-[#111] p-6 text-center sm:p-12">
              <span aria-hidden className="mx-auto block h-1 w-16 -skew-x-[20deg] bg-apex-red" />
              <h2 className="mt-6 font-display text-3xl uppercase text-white sm:text-4xl">{t.pricing.unknownHeading}</h2>
              <p className="mx-auto mt-4 max-w-xl text-apex-gray sm:text-lg">{t.pricing.unknownBody}</p>
              <PhoneButtons className="mt-8" />
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm uppercase tracking-[0.15em] text-apex-gray hover:text-apex-red-bright"
              >
                <InstagramIcon className="h-4 w-4" />
                {t.pricing.messageInstagram}
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
