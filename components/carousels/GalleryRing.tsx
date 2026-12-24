"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig, type GalleryImage } from "@/lib/site-config";
import { useLanguage } from "@/lib/i18n/context";
import { RING_STAGE_CLASS, RING_WRAPPER_CLASS } from "./ring-layout";

interface RingLayout {
  count: number;
  cardW: number;
  cardH: number;
  gap: number;
  perspective: number;
  autoSpeed: number; // deg/s
}

const DESKTOP: RingLayout = { count: 14, cardW: 176, cardH: 232, gap: 18, perspective: 1200, autoSpeed: -7 };
const MOBILE: RingLayout = { count: 9, cardW: 110, cardH: 146, gap: 12, perspective: 800, autoSpeed: -9 };

const TAP_SLOP = 6;
const MAX_FLING = 540; // deg/s

const radiusFor = (l: RingLayout, count: number) =>
  (l.cardW + l.gap) / (2 * Math.tan(Math.PI / Math.max(count, 3)));

export default function GalleryRing() {
  const { lang, t } = useLanguage();
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const layout = compact ? MOBILE : DESKTOP;
  const images = siteConfig.gallery.slice(0, layout.count);
  const count = images.length;
  const radius = radiusFor(layout, count);

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const geo = useRef({ radius, count, autoSpeed: layout.autoSpeed });
  const state = useRef({ angle: 0, vel: layout.autoSpeed, raf: 0, last: 0, inView: false, reduced: false });
  const drag = useRef<{
    id: number;
    startX: number;
    startAngle: number;
    lastX: number;
    lastT: number;
    v: number;
    moved: boolean;
    tapIndex: number | null;
  } | null>(null);

  const apply = useCallback(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const { angle } = state.current;
    const { radius: r, count: c } = geo.current;
    ring.style.transform = `translateZ(${-r.toFixed(1)}px) rotateX(-6deg) rotateY(${angle.toFixed(3)}deg)`;
    // Dim cards as they turn away from the viewer.
    for (let i = 0; i < c; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const facing = Math.cos(((i * 360) / c + angle) * (Math.PI / 180));
      el.style.opacity = (0.28 + 0.72 * ((facing + 1) / 2) ** 1.4).toFixed(3);
    }
  }, []);

  const tick = useCallback(
    function loop(now: number) {
      const s = state.current;
      const dt = Math.min((now - (s.last || now)) / 1000, 1 / 20);
      s.last = now;
      if (!drag.current) {
        const target = s.reduced ? 0 : geo.current.autoSpeed;
        // Momentum decays smoothly back to the idle auto-spin speed.
        s.vel += (target - s.vel) * (1 - Math.exp(-dt * (s.reduced ? 6 : 1.4)));
        s.angle = (s.angle + s.vel * dt) % 360;
      }
      apply();
      const idle = s.reduced && !drag.current && Math.abs(s.vel) < 0.05;
      s.raf = s.inView && !document.hidden && !idle ? requestAnimationFrame(loop) : 0;
    },
    [apply],
  );

  const start = useCallback(() => {
    const s = state.current;
    if (!s.raf && s.inView && !document.hidden) {
      s.last = 0;
      s.raf = requestAnimationFrame(tick);
    }
  }, [tick]);

  const stop = useCallback(() => {
    const s = state.current;
    if (s.raf) cancelAnimationFrame(s.raf);
    s.raf = 0;
  }, []);

  useLayoutEffect(() => {
    geo.current = { radius, count, autoSpeed: layout.autoSpeed };
    apply();
  }, [radius, count, layout.autoSpeed, apply]);

  useEffect(() => {
    const s = state.current;
    const mqCompact = window.matchMedia("(max-width: 767px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reduced = mqReduced.matches;
    if (s.reduced) s.vel = 0;
    const onCompact = () => setCompact(mqCompact.matches);
    const onReduced = () => {
      s.reduced = mqReduced.matches;
      start();
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    mqCompact.addEventListener("change", onCompact);
    mqReduced.addEventListener("change", onReduced);
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(([entry]) => {
      s.inView = entry.isIntersecting;
      if (s.inView) start();
      else stop();
    });
    if (stageRef.current) observer.observe(stageRef.current);

    return () => {
      observer.disconnect();
      mqCompact.removeEventListener("change", onCompact);
      mqReduced.removeEventListener("change", onReduced);
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [start, stop]);

  // ---- Pointer: drag / swipe with throw, tap to open ----
  const degPerPx = () => 360 / (2 * Math.PI * geo.current.radius);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const cardEl = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startAngle: state.current.angle,
      lastX: e.clientX,
      lastT: e.timeStamp,
      v: 0,
      moved: false,
      tapIndex: cardEl ? Number(cardEl.dataset.index) : null,
    };
    state.current.vel = 0;
    start();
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
    const instV = (((e.clientX - d.lastX) / dtMs) * 1000) * degPerPx();
    d.v = 0.7 * instV + 0.3 * d.v;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    state.current.angle = d.startAngle + dx * degPerPx();
    if (!state.current.raf) apply();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const s = state.current;
    if (d.moved) {
      const v = e.timeStamp - d.lastT > 80 ? 0 : d.v;
      s.vel = s.reduced ? 0 : Math.max(-MAX_FLING, Math.min(MAX_FLING, v));
    } else if (!cancelled && d.tapIndex !== null) {
      setOpenIndex(d.tapIndex);
    }
    start();
  };

  const rotateBy = (dir: 1 | -1) => {
    state.current.angle += (dir * 360) / count;
    apply();
  };

  return (
    <div className={RING_WRAPPER_CLASS}>
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e)}
        onPointerCancel={(e) => endDrag(e, true)}
        className={`${RING_STAGE_CLASS} cursor-grab touch-pan-y select-none active:cursor-grabbing`}
        style={{ perspective: layout.perspective }}
      >
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 will-change-transform"
          style={{ transformStyle: "preserve-3d", width: 0, height: 0 }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-index={i}
              className="absolute"
              style={{
                width: layout.cardW,
                height: layout.cardH,
                left: -layout.cardW / 2,
                top: -layout.cardH / 2,
                transform: `rotateY(${(i * 360) / count}deg) translateZ(${radius.toFixed(1)}px)`,
              }}
            >
              <span
                aria-hidden
                className="clip-card relative block h-full w-full overflow-hidden border border-white/10 bg-[#111] transition-colors hover:border-apex-red"
              >
                <GalleryCardContent img={img} index={i} label={t.home.galleryPlaceholder} lang={lang} sizes={`${layout.cardW}px`} />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible controls (keyboard / screen-reader path to the photos) */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => rotateBy(1)}
          aria-label={t.home.lightboxPrev}
          className="clip-card-sm flex h-11 w-11 items-center justify-center border border-white/15 bg-[#111] text-white hover:border-apex-red hover:text-apex-red-bright"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <p className="px-2 text-center font-heading text-xs uppercase tracking-[0.18em] text-apex-gray">
          {t.home.galleryHint}
        </p>
        <button
          type="button"
          onClick={() => rotateBy(-1)}
          aria-label={t.home.lightboxNext}
          className="clip-card-sm flex h-11 w-11 items-center justify-center border border-white/15 bg-[#111] text-white hover:border-apex-red hover:text-apex-red-bright"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <ul className="sr-only">
        {images.map((img, i) => (
          <li key={i}>
            <button type="button" onClick={() => setOpenIndex(i)}>
              {img.alt[lang]}
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null &&
        createPortal(
          <Lightbox
            images={images}
            index={openIndex}
            onIndex={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />,
          document.body,
        )}
    </div>
  );
}

function GalleryCardContent({
  img,
  index,
  label,
  lang,
  sizes,
}: {
  img: GalleryImage;
  index: number;
  label: string;
  lang: "en" | "ka";
  sizes: string;
}) {
  if (img.src) {
    return <Image src={img.src} alt={img.alt[lang]} fill sizes={sizes} className="object-cover" draggable={false} />;
  }
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#151515,#151515_10px,#101010_10px,#101010_20px)]">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-apex-red/70" />
      <Camera className="h-6 w-6 text-apex-red/80" strokeWidth={1.5} aria-hidden />
      <span className="font-display text-lg tracking-wide text-white/80">APEX</span>
      <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-apex-gray">
        {label} {String(index + 1).padStart(2, "0")}
      </span>
    </span>
  );
}

function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const img = images[index];
  const n = images.length;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
      else if (e.key === "ArrowRight") onIndex((index + 1) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onClose, onIndex]);

  const navBtn =
    "clip-card-sm flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 bg-black/60 text-white hover:border-apex-red hover:text-apex-red-bright";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.alt[lang]}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label={t.home.lightboxClose} className={`${navBtn} absolute right-4 top-4`}>
        <X className="h-6 w-6" />
      </button>
      <div className="flex w-full max-w-4xl items-center gap-3">
        <button type="button" onClick={() => onIndex((index - 1 + n) % n)} aria-label={t.home.lightboxPrev} className={`${navBtn} hidden sm:flex`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <figure className="min-w-0 flex-1">
          <div className="clip-card relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#111]">
            <GalleryCardContent img={img} index={index} label={t.home.galleryPlaceholder} lang={lang} sizes="(max-width: 896px) 92vw, 840px" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm text-apex-gray">
            <span className="min-w-0 truncate">{img.alt[lang]}</span>
            <span className="shrink-0 font-heading tracking-wider text-white/70">
              {index + 1} / {n}
            </span>
          </figcaption>
          <div className="mt-4 flex justify-center gap-4 sm:hidden">
            <button type="button" onClick={() => onIndex((index - 1 + n) % n)} aria-label={t.home.lightboxPrev} className={navBtn}>
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => onIndex((index + 1) % n)} aria-label={t.home.lightboxNext} className={navBtn}>
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </figure>
        <button type="button" onClick={() => onIndex((index + 1) % n)} aria-label={t.home.lightboxNext} className={`${navBtn} hidden sm:flex`}>
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
