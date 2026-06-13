## 2025-05-22 - LCP Optimization for Hero Sections
**Learning:** In this codebase, the Hero section in `HomePageClient.tsx` was using a CSS `background-image`. Replacing it with a Next.js `Image` component with the `priority` prop significantly improves LCP by ensuring the hero image is preloaded and optimized.
**Action:** Always check hero sections for CSS background images and replace them with Next.js `Image` components using `priority` and `sizes="100vw"` for full-width hero sections.

## 2025-05-22 - GPU Acceleration for Marquee Animations
**Learning:** Marquee animations that run infinitely can cause high CPU usage if not optimized. Adding `will-change: transform` to the animated element promotes it to a compositor layer, enabling GPU acceleration.
**Action:** For infinite animations like marquees, always include `will-change: transform` (or other relevant properties) to offload the work to the GPU and reduce main-thread load.
