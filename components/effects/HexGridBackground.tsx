"use client";

import { useEffect, useRef } from "react";

interface Hex {
  col: number;
  row: number;
  x: number;
  y: number;
  activatedAt: number;
}

const HEX_SIZE = 22;
const HEX_SIZE_SMALL_VIEWPORT = 28;
const SMALL_VIEWPORT_WIDTH = 640;
const EMBER_RADIUS = 60;
const CLICK_BURST_RADIUS = 96;
const EMBER_DURATION = 1000;
const HAZE_RADIUS = 300;
const PULSE_PERIOD = 5200;
const RESIZE_DEBOUNCE = 150;
const NEIGHBOR_SEARCH_RANGE = 3;
/** Hexes are grouped into this many pulse phases; each group is one Path2D. */
const PHASE_BUCKETS = 12;
/** Idle (no embers) frame interval: the pulse is slow, so ~30fps / ~15fps is plenty. */
const IDLE_FRAME_MS_DESKTOP = 33;
const IDLE_FRAME_MS_TOUCH = 66;

function hexToRgb(hex: string): string {
  const clean = hex.trim().replace("#", "");
  const value = parseInt(clean, 16);
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
}

function addHexPath(path: Path2D | CanvasRenderingContext2D, x: number, y: number, size: number) {
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const px = x + size * Math.cos(angle);
    const py = y + size * Math.sin(angle);
    if (i === 0) path.moveTo(px, py);
    else path.lineTo(px, py);
  }
  path.closePath();
}

/**
 * Single fixed full-page canvas — the site's only background layer.
 * Idle: faint red hex outlines with a slow pulse (hexes batched into a few
 * Path2D groups, so a frame is ~12 strokes instead of ~1000). On desktop the
 * cursor lights up nearby hexes leaving a fading ember trail.
 * Performance: DPR capped (2 desktop / 1.5 touch), idle frames throttled,
 * loop paused while the tab is hidden, started only once the browser is idle.
 * Touch devices get the ambient pulse only; reduced-motion gets one static frame.
 */
export default function HexGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const animate = !prefersReducedMotion;
    const interactive = animate && !isTouch;
    const maxDpr = isTouch ? 1.5 : 2;
    const idleFrameMs = isTouch ? IDLE_FRAME_MS_TOUCH : IDLE_FRAME_MS_DESKTOP;

    const rootStyles = getComputedStyle(document.documentElement);
    const redRgb = hexToRgb(rootStyles.getPropertyValue("--color-apex-red") || "#dc2626");
    const redBrightRgb = hexToRgb(rootStyles.getPropertyValue("--color-apex-red-bright") || "#ef4444");

    let hexMap = new Map<string, Hex>();
    let buckets: Path2D[] = [];
    const embers = new Set<Hex>();
    let hexSize = HEX_SIZE;
    let colSpacing = HEX_SIZE * 1.5;
    let rowSpacing = Math.sqrt(3) * HEX_SIZE;
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const mouse = { x: 0, y: 0, active: false };

    const buildGrid = () => {
      hexSize = viewW < SMALL_VIEWPORT_WIDTH ? HEX_SIZE_SMALL_VIEWPORT : HEX_SIZE;
      colSpacing = hexSize * 1.5;
      rowSpacing = Math.sqrt(3) * hexSize;
      const cols = Math.ceil(viewW / colSpacing) + 2;
      const rows = Math.ceil(viewH / rowSpacing) + 2;

      const nextMap = new Map<string, Hex>();
      const nextBuckets = Array.from({ length: PHASE_BUCKETS }, () => new Path2D());
      for (let col = 0; col < cols; col++) {
        const x = col * colSpacing;
        const yOffset = col % 2 === 0 ? 0 : rowSpacing / 2;
        for (let row = 0; row < rows; row++) {
          const y = row * rowSpacing + yOffset;
          nextMap.set(`${col},${row}`, { col, row, x, y, activatedAt: 0 });
          addHexPath(nextBuckets[(Math.random() * PHASE_BUCKETS) | 0], x, y, hexSize);
        }
      }
      hexMap = nextMap;
      buckets = nextBuckets;
      embers.clear();
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    };

    // Reverse the grid formula to find the handful of hexes near (x, y)
    // instead of testing every hex.
    const activateNearby = (x: number, y: number, radius: number) => {
      const now = performance.now();
      const approxCol = Math.round(x / colSpacing);
      for (let col = approxCol - NEIGHBOR_SEARCH_RANGE; col <= approxCol + NEIGHBOR_SEARCH_RANGE; col++) {
        const yOffset = col % 2 === 0 ? 0 : rowSpacing / 2;
        const approxRow = Math.round((y - yOffset) / rowSpacing);
        for (let row = approxRow - NEIGHBOR_SEARCH_RANGE; row <= approxRow + NEIGHBOR_SEARCH_RANGE; row++) {
          const hex = hexMap.get(`${col},${row}`);
          if (!hex) continue;
          const dx = hex.x - x;
          const dy = hex.y - y;
          if (dx * dx + dy * dy <= radius * radius) {
            hex.activatedAt = now;
            embers.add(hex);
          }
        }
      }
      wake();
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, viewW, viewH);

      if (interactive && mouse.active) {
        const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, HAZE_RADIUS);
        gradient.addColorStop(0, `rgba(${redRgb}, 0.25)`);
        gradient.addColorStop(1, `rgba(${redRgb}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(mouse.x - HAZE_RADIUS, mouse.y - HAZE_RADIUS, HAZE_RADIUS * 2, HAZE_RADIUS * 2);
      }

      ctx.lineWidth = 1;
      for (let b = 0; b < buckets.length; b++) {
        const alpha = animate
          ? 0.15 + 0.05 * Math.sin((now / PULSE_PERIOD) * Math.PI * 2 + (b / PHASE_BUCKETS) * Math.PI * 2)
          : 0.2;
        ctx.strokeStyle = `rgba(${redRgb}, ${alpha.toFixed(3)})`;
        ctx.stroke(buckets[b]);
      }

      for (const hex of embers) {
        const elapsed = now - hex.activatedAt;
        if (elapsed >= EMBER_DURATION) {
          embers.delete(hex);
          continue;
        }
        const intensity = 1 - elapsed / EMBER_DURATION;
        ctx.beginPath();
        addHexPath(ctx, hex.x, hex.y, hexSize);
        ctx.shadowColor = `rgba(${redBrightRgb}, ${Math.min(intensity * 0.85 + 0.2, 1)})`;
        ctx.shadowBlur = intensity * 18;
        ctx.fillStyle = `rgba(${redBrightRgb}, ${intensity * 0.85})`;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(${redRgb}, ${0.4 + intensity * 0.5})`;
        ctx.stroke();
      }
    };

    let rafId = 0;
    let lastDraw = 0;
    let running = false;

    const loop = (now: number) => {
      rafId = 0;
      if (!running) return;
      const busy = embers.size > 0 || mouse.active;
      if (busy || now - lastDraw >= idleFrameMs) {
        lastDraw = now;
        draw(now);
      }
      rafId = requestAnimationFrame(loop);
    };

    function wake() {
      if (running && !rafId) rafId = requestAnimationFrame(loop);
    }

    const startLoop = () => {
      if (!animate || document.hidden) return;
      running = true;
      wake();
    };

    const stopLoop = () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    resizeCanvas();
    draw(performance.now());

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        draw(performance.now());
      }, RESIZE_DEBOUNCE);
    };
    window.addEventListener("resize", onResize);

    const onVisibility = () => (document.hidden ? stopLoop() : startLoop());
    document.addEventListener("visibilitychange", onVisibility);

    let moveScheduled = false;
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (!moveScheduled) {
        moveScheduled = true;
        requestAnimationFrame(() => {
          moveScheduled = false;
          activateNearby(mouse.x, mouse.y, EMBER_RADIUS);
        });
      }
    };
    const onClick = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      activateNearby(mouse.x, mouse.y, CLICK_BURST_RADIUS);
    };
    const onMouseLeaveWindow = () => {
      mouse.active = false;
    };

    if (interactive) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("click", onClick);
      document.addEventListener("mouseleave", onMouseLeaveWindow);
    }

    // Keep the main thread free during initial load: start animating once idle.
    let idleHandle: number | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    if (animate) {
      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(startLoop, { timeout: 2500 });
      } else {
        idleTimer = setTimeout(startLoop, 1200);
      }
    }

    return () => {
      stopLoop();
      if (idleHandle !== null) window.cancelIdleCallback(idleHandle);
      if (idleTimer) clearTimeout(idleTimer);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (interactive) {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("click", onClick);
        document.removeEventListener("mouseleave", onMouseLeaveWindow);
      }
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
