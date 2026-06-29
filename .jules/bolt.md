## 2026-06-29 - [Optimizing Hero LCP and Marquee Smoothness]
**Learning:** Replacing CSS `background-image` with Next.js `Image` (using `priority` and `fill`) significantly improves LCP by leveraging automatic optimization and preloading. Additionally, adding `will-change: transform` to marquee animations prevents main-thread jank by promoting the element to its own compositor layer.
**Action:** Always prefer Next.js `Image` for critical above-the-fold backgrounds and use `will-change` hints for continuous animations to ensure GPU acceleration.
