## 2025-05-15 - Optimize Homepage Hero LCP and Marquee Performance

**Learning:** Using CSS `background-image` for hero sections is a performance anti-pattern in Next.js as it delays image discovery by the browser and lacks automatic optimization. Additionally, marquee animations without `will-change: transform` can lead to stuttering on lower-end devices as they may not be GPU-accelerated.

**Action:** Always prefer Next.js `<Image />` with `priority` and `fill` for hero backgrounds to optimize LCP. Add `will-change: transform` to marquee containers to ensure smooth, hardware-accelerated animations.
