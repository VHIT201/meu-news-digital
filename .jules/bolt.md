## 2025-05-22 - [Optimizing Hero LCP and Marquee Smoothness]
**Learning:** In Next.js App Router, replacing CSS `background-image` with the `Image` component (using `priority` and `fill`) is a reliable way to boost LCP scores. Additionally, for long-running animations like marquees, `will-change: transform` ensures the browser promotes the element to a composite layer, preventing layout thrashing and ensuring smooth 60fps motion even on lower-end devices.
**Action:** Always prefer Next.js `Image` for hero backgrounds and use `will-change` for constant UI animations.
