## 2026-06-15 - Hero LCP and Marquee Animation Optimization
**Learning:** Using CSS `background-image` for hero sections is a significant LCP bottleneck as it's not prioritized by the browser and lacks Next.js image optimizations. Marquee animations without GPU acceleration can cause main-thread stuttering.
**Action:** Always use Next.js `Image` with `priority` and `fill` for hero backgrounds. Add `will-change: transform` to high-frequency animations like marquees to promote them to a compositor layer.
