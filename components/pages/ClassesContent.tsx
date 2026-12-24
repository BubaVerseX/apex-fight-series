"use client";

import { Clock, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import DisciplineIcon from "@/components/icons/DisciplineIcon";
import PageHero from "@/components/ui/PageHero";
import PhoneButtons from "@/components/ui/PhoneButtons";

export default function ClassesContent() {
  const { lang, t } = useLanguage();
  const otherLang = lang === "en" ? "ka" : "en";

  return (
    <div>
      <PageHero title={t.classes.pageHeading}>
        <p className="mx-auto mt-5 max-w-2xl text-apex-gray sm:text-lg">{t.classes.pageIntro}</p>
      </PageHero>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {siteConfig.disciplines.map((item, i) => {
              const sessions = siteConfig.schedule?.filter((s) => s.disciplineId === item.id) ?? [];
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="clip-card relative flex scroll-mt-24 flex-col border border-white/10 bg-[#111] p-6 transition-colors hover:border-apex-red/50"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-apex-red/70" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span aria-hidden className="font-display text-2xl text-white/50">{String(i + 1).padStart(2, "0")}</span>
                      <h2 className="mt-1 font-heading text-xl uppercase tracking-wide text-white sm:text-2xl">
                        {item.name[lang]}
                      </h2>
                      {item.name[otherLang] !== item.name[lang] && (
                        <p lang={otherLang} className="text-sm text-apex-gray-dark">
                          {item.name[otherLang]}
                        </p>
                      )}
                    </div>
                    <DisciplineIcon icon={item.icon} className="h-10 w-10 shrink-0 text-apex-red-bright" strokeWidth={1.5} />
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-apex-gray">{item.description[lang]}</p>
                  <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-apex-gray">
                      <TrendingUp className="h-4 w-4 text-apex-red" aria-hidden />
                      <dt className="font-heading uppercase tracking-wider text-white/70">{t.classes.levelLabel}:</dt>
                      <dd>{item.level[lang]}</dd>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-apex-gray">
                      <Clock className="h-4 w-4 text-apex-red" aria-hidden />
                      <dt className="font-heading uppercase tracking-wider text-white/70">{t.classes.scheduleLabel}:</dt>
                      <dd>
                        {sessions.length > 0
                          ? sessions.map((s) => `${s.day[lang]} ${s.time}`).join(" · ")
                          : t.classes.scheduleUnknown}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>

          <div className="clip-card mx-auto mt-14 max-w-3xl border border-apex-red/40 bg-apex-red/10 p-6 text-center sm:p-10">
            <h2 className="font-display text-2xl text-white sm:text-3xl">{t.classes.ctaHeading}</h2>
            <p className="mx-auto mt-3 max-w-xl text-apex-gray">{t.classes.ctaBody}</p>
            <PhoneButtons className="mt-6" />
          </div>
        </div>
      </section>
    </div>
  );
}
