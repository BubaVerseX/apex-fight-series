import { siteConfig } from "@/lib/site-config";
import DisciplineIcon from "@/components/icons/DisciplineIcon";
import { ARC_STAGE_CLASS, ARC_WRAPPER_CLASS } from "./arc-layout";
import { RING_WRAPPER_CLASS } from "./ring-layout";

/**
 * Lightweight, server-rendered stand-ins shown until the carousels are
 * scrolled near and their chunks load. Same outer size as the real thing,
 * and the discipline names stay in the HTML for search engines.
 */
export function ArcFallback({ lang }: { lang: "en" | "ka" }) {
  const first = siteConfig.disciplines[0];
  return (
    <div className={ARC_WRAPPER_CLASS}>
      <div className={`${ARC_STAGE_CLASS} flex items-start justify-center pt-2`}>
        <div className="clip-card flex h-[236px] w-[168px] flex-col justify-between border border-apex-red bg-[#111] p-4 md:h-[300px] md:w-[220px] md:p-5">
          <div className="flex items-start justify-between">
            <span aria-hidden className="font-display text-2xl text-white/50">01</span>
            <DisciplineIcon icon={first.icon} className="h-9 w-9 text-apex-red-bright" strokeWidth={1.5} />
          </div>
          <span className="font-heading text-lg uppercase text-white">{first.name[lang]}</span>
        </div>
      </div>
      <ul className="mx-auto flex max-w-xl flex-wrap justify-center gap-x-3 gap-y-1 px-4 font-heading text-xs uppercase tracking-wider text-apex-gray">
        {siteConfig.disciplines.map((d) => (
          <li key={d.id}>{d.name[lang]}</li>
        ))}
      </ul>
    </div>
  );
}

export function RingFallback() {
  return <div aria-hidden className={RING_WRAPPER_CLASS} />;
}
