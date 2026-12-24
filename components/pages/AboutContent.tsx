"use client";

import Image from "next/image";
import { Trophy, UserRound } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import PageHero from "@/components/ui/PageHero";
import LogoMark from "@/components/ui/LogoMark";

function Portrait({ src, alt, soon = false }: { src: string | null; alt: string; soon?: boolean }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[repeating-linear-gradient(135deg,#1c1c1c,#1c1c1c_10px,#141414_10px,#141414_20px)]">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <UserRound className={`h-16 w-16 ${soon ? "text-white/15" : "text-apex-red/60"}`} strokeWidth={1.25} aria-hidden />
        </div>
      )}
    </div>
  );
}

export default function AboutContent() {
  const { lang, t } = useLanguage();
  const soonSlots = Array.from({ length: siteConfig.coachPlaceholderSlots });

  return (
    <div>
      <PageHero title={t.about.pageHeading}>
        <p className="mt-4 font-heading text-sm uppercase tracking-[0.2em] text-apex-red-bright">
          {siteConfig.slogans.primary[lang]}
        </p>
      </PageHero>

      {/* STORY */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="slash-accent font-display text-3xl uppercase text-white sm:text-4xl">{t.about.storyHeading}</h2>
            <p className="mt-6 text-base leading-relaxed text-apex-gray sm:text-lg">{siteConfig.about.body[lang]}</p>
            <p className="mt-6 font-heading text-sm uppercase tracking-[0.15em] text-white/70">
              {siteConfig.opened.label[lang]} · {siteConfig.address[lang]}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[16rem] sm:max-w-xs">
            <LogoMark src="/logo.png" alt="" width={400} height={400} sizes="(max-width: 640px) 256px, 320px" />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-white sm:text-4xl">{t.about.valuesHeading}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {siteConfig.about.values.map((v, i) => (
              <li key={v.en} className="clip-card border border-white/10 bg-[#111] p-5 sm:p-7">
                <span className="font-display text-2xl text-apex-red-bright">0{i + 1}</span>
                <p className="mt-2 font-display text-xl uppercase text-white [overflow-wrap:anywhere] sm:text-3xl">{v[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COACHES */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-white sm:text-4xl">{t.about.coachesHeading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.coaches.map((coach) => (
              <article key={coach.name.en} className="clip-card overflow-hidden border border-apex-red/50 bg-[#111]">
                <Portrait src={coach.photo} alt={coach.name[lang]} />
                <div className="p-5">
                  <h3 className="font-heading text-lg uppercase tracking-wide text-white">{coach.name[lang]}</h3>
                  <p className="mt-1 font-heading text-xs uppercase tracking-wider text-apex-red-bright">{coach.role[lang]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-apex-gray">{coach.bio[lang]}</p>
                </div>
              </article>
            ))}
            {soonSlots.map((_, i) => (
              <article
                key={`soon-${i}`}
                className="clip-card overflow-hidden border border-dashed border-white/15 bg-[#111]/60"
              >
                <Portrait src={null} alt="" soon />
                <div className="p-5">
                  <span className="inline-block border border-white/20 px-2 py-0.5 font-heading text-[10px] uppercase tracking-[0.2em] text-apex-gray">
                    {t.about.coachSoonName}
                  </span>
                  <p className="mt-2 font-heading text-xs uppercase tracking-wider text-apex-gray-dark">{t.about.coachSoonRole}</p>
                  <p className="mt-3 text-sm leading-relaxed text-apex-gray-dark">{t.about.coachSoonBio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FIGHTERS */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-white sm:text-4xl">{t.about.fightersHeading}</h2>
          <p className="mt-3 text-apex-gray">{t.about.fightersSub}</p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {siteConfig.fighters.map((f) => (
              <article key={f.name.en} className="clip-card flex items-stretch overflow-hidden border border-white/10 bg-[#111]">
                <div className="w-28 shrink-0 sm:w-40">
                  <Portrait src={f.photo} alt={f.name[lang]} />
                </div>
                <div className="flex min-w-0 flex-col justify-center p-5">
                  <p className="flex items-center gap-1.5 font-heading text-xs uppercase tracking-wider text-apex-red-bright">
                    <Trophy className="h-3.5 w-3.5" aria-hidden />
                    {t.about.fighterRole}
                  </p>
                  <h3 className="mt-1 font-heading text-lg uppercase tracking-wide text-white sm:text-xl">{f.name[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-apex-gray">{f.bio[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
