// Shared between GalleryRing and its fallback so the lazy-loaded ring
// occupies exactly the reserved space (no layout shift).
export const RING_STAGE_CLASS = "relative h-[260px] w-full overflow-hidden md:h-[360px]";
// Stage + controls row (mt-4 + 44px buttons).
export const RING_WRAPPER_CLASS = "h-[320px] md:h-[420px]";
