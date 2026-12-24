"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useLanguage } from "@/lib/i18n/context";
import DisciplineIcon from "@/components/icons/DisciplineIcon";
import { ARC_STAGE_CLASS, ARC_WRAPPER_CLASS } from "./arc-layout";

const ITEMS = siteConfig.disciplines;
const N = ITEMS.length;

/** Shrinks el's font size (min 11px) until no single word overflows its box. */
function fitText(el: HTMLElement) {
  el.style.fontSize = "";
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth + 0.5 && size > 11) {
    size -= 1;
    el.style.fontSize = `${size}px`;
  }
}

interface Layout {
  cardW: number;
  cardH: number;
  stepDeg: number;
  radius: number;
}

const DESKTOP: Layout = { cardW: 220, cardH: 300, stepDeg: 13, radius: 1100 };
const MOBILE: Layout = { cardW: 168, cardH: 236, stepDeg: 17, radius: 760 };

// Spring constants (mass = 1). Slightly under critical damping (2·√k ≈ 26)
// so cards overshoot a touch and settle — the "spring-like" feel.
const STIFFNESS = 170;
const DAMPING = 22;
const TAP_SLOP = 6;

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Shortest signed distance on the loop, in [-N/2, N/2). */
const wrap = (d: number) => mod(d + N / 2, N) - N / 2;

export default function ArcCarousel() {
  const { lang, t } = useLanguage();
  const otherLang = lang === "en" ? "ka" : "en";

  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [active, setActive] = useState(0);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const layoutRef = useRef<Layout>(compact ? MOBILE : DESKTOP);
  const reducedRef = useRef(false);

  // Animation state lives in a ref: the rAF loop writes transforms directly
  // to the DOM, so React only re-renders when the active card changes.
  const anim = useRef({ pos: 0, vel: 0, target: 0, raf: 0, last: 0, activeIdx: 0 });
  const drag = useRef<{
    id: number;
    startX: number;
    startPos: number;
    lastX: number;
    lastT: number;
    vx: number;
    moved: boolean;
    tapIndex: number | null;
  } | null>(null);

  const applyLayout = useCallback(() => {
    const { pos } = anim.current;
    const { stepDeg, radius } = layoutRef.current;
    for (let i = 0; i < N; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const d = wrap(i - pos);
      const ad = Math.abs(d);
      const theta = (d * stepDeg * Math.PI) / 180;
      const x = radius * Math.sin(theta);
      const y = radius * (1 - Math.cos(theta));
      const scale = 1 - Math.min(ad, 3) * 0.11;
      const opacity = ad <= 2.2 ? 1 - ad * 0.14 : Math.max(0, 0.69 - (ad - 2.2) * 0.8);
      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${(d * stepDeg).toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    }
    const idx = mod(Math.round(pos), N);
    if (idx !== anim.current.activeIdx) {
      anim.current.activeIdx = idx;
      setActive(idx);
    }
  }, []);

  const tick = useCallback(
    function loop(now: number) {
      const a = anim.current;
      const dt = Math.min((now - (a.last || now)) / 1000, 1 / 30);
      a.last = now;
      const acc = STIFFNESS * (a.target - a.pos) - DAMPING * a.vel;
      a.vel += acc * dt;
      a.pos += a.vel * dt;
      if (Math.abs(a.target - a.pos) < 0.0005 && Math.abs(a.vel) < 0.0005) {
        a.pos = a.target;
        a.vel = 0;
        a.raf = 0;
        applyLayout();
        return;
      }
      applyLayout();
      a.raf = requestAnimationFrame(loop);
    },
    [applyLayout],
  );

  const startSpring = useCallback(() => {
    const a = anim.current;
    if (reducedRef.current) {
      a.pos = a.target;
      a.vel = 0;
      applyLayout();
      return;
    }
    if (!a.raf) {
      a.last = 0;
      a.raf = requestAnimationFrame(tick);
    }
  }, [applyLayout, tick]);

  const goTo = useCallback(
    (index: number) => {
      const a = anim.current;
      const base = Math.round(a.target);
      a.target = base + wrap(index - mod(base, N));
      startSpring();
    },
    [startSpring],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const a = anim.current;
      a.target = Math.round(a.target) + dir;
      startSpring();
    },
    [startSpring],
  );

  useEffect(() => {
    const mqCompact = window.matchMedia("(max-width: 767px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = mqReduced.matches;
    const onCompact = () => setCompact(mqCompact.matches);
    const onReduced = () => (reducedRef.current = mqReduced.matches);
    mqCompact.addEventListener("change", onCompact);
    mqReduced.addEventListener("change", onReduced);
    const a = anim.current;
    return () => {
      mqCompact.removeEventListener("change", onCompact);
      mqReduced.removeEventListener("change", onReduced);
      if (a.raf) cancelAnimationFrame(a.raf);
      a.raf = 0;
    };
  }, []);

  // Layout effect so cards are positioned before the first paint.
  useLayoutEffect(() => {
    layoutRef.current = compact ? MOBILE : DESKTOP;
    applyLayout();
  }, [compact, applyLayout]);

  // ---- Pointer: mouse drag + touch swipe + tap-to-select ----
  const pxPerStep = () => {
    const { radius, stepDeg } = layoutRef.current;
    return radius * Math.sin((stepDeg * Math.PI) / 180);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const cardEl = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    const a = anim.current;
    if (a.raf) cancelAnimationFrame(a.raf);
    a.raf = 0;
    a.target = a.pos;
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: a.pos,
      lastX: e.clientX,
      lastT: e.timeStamp,
      vx: 0,
      moved: false,
      tapIndex: cardEl ? Number(cardEl.dataset.index) : null,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > TAP_SLOP) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const dtMs = Math.max(e.timeStamp - d.lastT, 1);
    // Exponentially smoothed velocity (px/ms) for a natural fling.
    d.vx = 0.7 * ((e.clientX - d.lastX) / dtMs) + 0.3 * d.vx;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    anim.current.pos = d.startPos - dx / pxPerStep();
    anim.current.vel = 0;
    applyLayout();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const a = anim.current;
    if (d.moved) {
      // Stale velocity if the finger rested before lifting.
      const vx = e.timeStamp - d.lastT > 80 ? 0 : d.vx;
      const velPos = (-vx * 1000) / pxPerStep();
      const projected = a.pos + Math.max(-3, Math.min(3, velPos * 0.18));
      a.vel = velPos;
      a.target = Math.round(projected);
      startSpring();
    } else if (!cancelled && d.tapIndex !== null) {
      goTo(d.tapIndex);
    } else {
      a.target = Math.round(a.pos);
      startSpring();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  // Never break inside a word: if the longest word of a name doesn't fit the
  // card (or the name row under the arc), step the font size down until it does.
  useLayoutEffect(() => {
    const fitAll = () => {
      const els: HTMLElement[] = [];
      cardRefs.current.forEach((card) => {
        const h = card?.querySelector<HTMLElement>("[data-fit]");
        if (h) els.push(h);
      });
      if (nameRef.current) els.push(nameRef.current);
      for (const el of els) fitText(el);
    };
    fitAll();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) fitAll();
    });
    window.addEventListener("resize", fitAll);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", fitAll);
    };
  }, [lang, compact, active]);

  const layout = compact ? MOBILE : DESKTOP;
  const current = ITEMS[active];

  return (
    <div className={ARC_WRAPPER_CLASS}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t.home.disciplinesHeading}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e)}
        onPointerCancel={(e) => endDrag(e, true)}
        className={`${ARC_STAGE_CLASS} cursor-grab touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-apex-red/70 active:cursor-grabbing`}
      >
        {ITEMS.map((item, i) => {
          const isActive = i === active;
          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-index={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${N}: ${item.name[lang]}`}
              aria-current={isActive ? "true" : undefined}
              className="absolute left-1/2 top-2 will-change-transform"
              style={{ width: layout.cardW, height: layout.cardH, transformOrigin: "50% 50%" }}
            >
              <div
                className={`clip-card relative flex h-full w-full flex-col justify-between border bg-[#111] p-4 transition-colors duration-300 sm:p-5 ${
                  isActive ? "border-apex-red" : "border-white/10"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-1 transition-colors duration-300 ${
                    isActive ? "bg-apex-red" : "bg-white/10"
                  }`}
                />
                <div className="flex items-start justify-between">
                  <span aria-hidden className="font-display text-2xl leading-none text-white/50 sm:text-3xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <DisciplineIcon
                    icon={item.icon}
                    className={`h-9 w-9 transition-colors duration-300 sm:h-11 sm:w-11 ${
                      isActive ? "text-apex-red-bright" : "text-white/40"
                    }`}
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h3 data-fit className="font-heading text-lg uppercase leading-tight tracking-wide text-white break-normal hyphens-none sm:text-xl">
                    {item.name[lang]}
                  </h3>
                  {item.name[otherLang] !== item.name[lang] && (
                    <p lang={otherLang} className="mt-1 text-xs text-apex-gray break-normal hyphens-none">
                      {item.name[otherLang]}
                    </p>
                  )}
                  <div
                    aria-hidden
                    className={`mt-3 h-[3px] w-10 -skew-x-[20deg] transition-colors duration-300 ${
                      isActive ? "bg-apex-red" : "bg-white/15"
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-4 text-center">
        <div className="flex w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t.home.carouselPrev}
            className="clip-card-sm flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#111] text-white transition-colors hover:border-apex-red hover:text-apex-red-bright"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <p ref={nameRef} aria-live="polite" className="min-w-0 flex-1 font-display text-2xl uppercase text-white break-normal hyphens-none sm:text-3xl">
            {current.name[lang]}
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t.home.carouselNext}
            className="clip-card-sm flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-[#111] text-white transition-colors hover:border-apex-red hover:text-apex-red-bright"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
        <p className="mt-2 h-[5.5rem] overflow-hidden text-sm leading-relaxed text-apex-gray">
          {current.description[lang]}
        </p>
        <div className="mt-2 flex items-center">
          {ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t.home.carouselGoTo(item.name[lang])}
              aria-pressed={i === active}
              className="group flex h-10 w-8 items-center justify-center"
            >
              <span
                className={`block h-2 -skew-x-[20deg] transition-all duration-300 ${
                  i === active ? "w-6 bg-apex-red" : "w-2.5 bg-white/25 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
