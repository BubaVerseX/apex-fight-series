// Shared between ArcCarousel and its server-rendered fallback so the
// lazy-loaded carousel occupies exactly the reserved space (no layout shift).
export const ARC_WRAPPER_CLASS = "relative flex h-[500px] flex-col md:h-[600px]";
export const ARC_STAGE_CLASS = "relative h-[300px] w-full shrink-0 overflow-hidden md:h-[400px]";
