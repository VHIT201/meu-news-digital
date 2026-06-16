## 2026-06-16 - Optimize Hero LCP and Marquee GPU acceleration

**Learning:** Replacing CSS `background-image` with Next.js `Image` using `priority` is a highly effective way to improve LCP in Next.js applications, especially for full-width hero sections. Additionally, explicitly enabling GPU acceleration with `will-change: transform` on continuous marquee animations reduces the main thread workload, resulting in smoother visual performance.

**Action:** Always prefer `next/image` over CSS backgrounds for critical above-the-fold assets. Use `will-change: transform` for complex animations to leverage hardware acceleration.
