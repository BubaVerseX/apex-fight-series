"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ChevronRight, Layers, CalendarCheck, MapPin, TrendingUp, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import AngularButton from "@/components/ui/AngularButton";
import LogoMark from "@/components/ui/LogoMark";
import InView from "@/components/InView";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { ArcFallback, RingFallback } from "@/components/carousels/Fallbacks";

// Carousel code is split out and only fetched once the section nears the
// viewport (InView), keeping it off the critical path for first load.
const ArcCarousel = dynamic(() => import("@/components/carousels/ArcCarousel"), { ssr: false });
const GalleryRing = dynamic(() => import("@/components/carousels/GalleryRing"), { ssr: false });

export default function HomeContent() {
  const { lang, t } = useLanguage();
  const [phone1, phone2] = siteConfig.phones;

  return (
    <div>
      {/* HERO */}
      <section className="bg-grain relative flex min-h-[92svh] flex-col justify-center overflow-hidden pb-24 pt-24 sm:pt-32">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220,38,38,0.16), transparent 60%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div className="min-w-0">
            <p className="font-heading text-xs uppercase tracking-[0.25em] text-apex-red-bright sm:text-sm sm:tracking-[0.3em]">
              {siteConfig.name} · {t.home.stats.locationValue}, {lang === "ka" ? "თბილისი" : "Tbilisi"}
            </p>
            <h1
              className={`mt-4 font-display leading-[0.95] tracking-tight text-white ${
                lang === "ka"
                  ? "text-[10vw] leading-[1.1] sm:text-5xl xl:text-6xl"
                  : "text-[15vw] leading-[0.9] sm:text-6xl lg:text-7xl xl:text-8xl"
              }`}
            >
              <span className="sr-only">APEX — </span>
              {t.home.heroHeadline1}
              <br />
              <span className="text-apex-red-bright">{t.home.heroHeadline2}</span>
            </h1>
            <p className="mt-5 inline-flex items-center gap-2 border border-apex-red/40 bg-apex-red/10 px-3 py-1.5 font-heading text-xs uppercase tracking-[0.15em] text-white">
              <span aria-hidden className="h-2 w-2 animate-pulse bg-apex-red motion-reduce:animate-none" />
              {siteConfig.opened.label[lang]}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-apex-gray sm:text-lg">
              {t.home.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <AngularButton href="/classes">{t.home.ctaPrimary}</AngularButton>
              <a href={`tel:${phone1.tel}`} className="btn-angular btn-angular-outline whitespace-nowrap">
                <Phone className="h-4 w-4" />
                {phone1.display}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-md lg:max-w-lg">
            {/* width/height capped at 600 so the 2x srcset (1200px) stays below
                logo.png's native 1804px — at or above native size Next's WebP
                encoder drops the alpha channel and flattens transparency to black */}
            <LogoMark
              src="/logo.png"
              alt={`${siteConfig.name} logo`}
              width={600}
              height={600}
              sizes="(max-width: 640px) 288px, (max-width: 1024px) 448px, 512px"
              preload
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-apex-black-soft clip-diagonal-up" />
      </section>

      {/* ABOUT + VALUES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="slash-accent font-display text-3xl uppercase text-white sm:text-4xl">
              {siteConfig.slogans.secondary[lang]}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-apex-gray sm:text-lg">{siteConfig.about.body[lang]}</p>
          </div>
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.2em] text-apex-red-bright">
              {t.home.valuesHeading}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              {siteConfig.about.values.map((v, i) => (
                <li
                  key={v.en}
                  className="clip-card relative border border-white/10 bg-[#111] p-4 sm:p-6"
                >
                  <span aria-hidden className="font-display text-xl text-white/50 sm:text-2xl">0{i + 1}</span>
                  <p className="mt-2 font-display text-lg uppercase text-white [overflow-wrap:anywhere] sm:text-2xl">
                    {v[lang]}
                  </p>
                  <span aria-hidden className="mt-3 block h-[3px] w-8 -skew-x-[20deg] bg-apex-red" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* DISCIPLINES — arc focus carousel */}
      <section className="overflow-hidden py-16 sm:py-24" aria-labelledby="disciplines-heading">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="disciplines-heading" className="font-display text-3xl text-white sm:text-4xl">
            {t.home.disciplinesHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-apex-gray">{t.home.disciplinesSub}</p>
          <p className="mt-2 font-heading text-xs uppercase tracking-[0.18em] text-apex-gray-dark">
            {t.home.carouselHint}
          </p>
        </div>

        <InView className="mt-8" fallback={<ArcFallback lang={lang} />}>
          <ArcCarousel />
        </InView>

        <div className="mt-4 text-center">
          <Link
            href="/classes"
            className="inline-flex min-h-11 items-center gap-1 font-heading text-sm uppercase tracking-[0.15em] text-apex-red-bright hover:text-white"
          >
            {t.home.seeAllClasses}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="relative bg-apex-red py-12 sm:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Layers, value: String(siteConfig.disciplines.length), label: t.home.stats.disciplines },
            { icon: CalendarCheck, value: "06.12.2026", label: t.home.stats.opened },
            { icon: MapPin, value: t.home.stats.locationValue, label: t.home.stats.location },
            { icon: TrendingUp, value: t.home.stats.levelsValue, label: t.home.stats.levels },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex min-w-0 flex-col items-center text-center">
              <Icon className="h-6 w-6 text-white/80" strokeWidth={1.75} aria-hidden />
              <span className="mt-2 max-w-full font-display text-2xl text-white [overflow-wrap:anywhere] sm:text-4xl">
                {value}
              </span>
              <span className="mt-1 font-heading text-xs uppercase tracking-[0.15em] text-white sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY — 3D image ring */}
      <section className="overflow-hidden py-16 sm:py-24" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="gallery-heading" className="font-display text-3xl text-white sm:text-4xl">
            {t.home.galleryHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-apex-gray">{t.home.gallerySub}</p>
        </div>
        <InView className="mt-6" fallback={<RingFallback />}>
          <GalleryRing />
        </InView>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-grain relative overflow-hidden py-20 text-center sm:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(220,38,38,0.18), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-white sm:text-5xl">{t.home.ctaBottomHeading}</h2>
          <p className="mt-5 text-apex-gray">{t.home.ctaBottomBody}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a href={`tel:${phone1.tel}`} className="btn-angular btn-angular-primary whitespace-nowrap">
              <Phone className="h-4 w-4" />
              {phone1.display}
            </a>
            <a href={`tel:${phone2.tel}`} className="btn-angular btn-angular-outline whitespace-nowrap">
              <Phone className="h-4 w-4" />
              {phone2.display}
            </a>
          </div>
          <a
            href={siteConfig.socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-heading text-sm uppercase tracking-[0.15em] text-apex-gray hover:text-apex-red-bright"
          >
            <InstagramIcon className="h-4 w-4" />
            {siteConfig.socials.instagram.handle}
          </a>
        </div>
      </section>
    </div>
  );
}
