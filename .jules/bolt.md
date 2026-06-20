# Bolt's Performance Journal

## 2026-06-20 - Hero Image Optimization
**Learning:** Replacing CSS `background-image` with the Next.js `Image` component using `priority` and `fill` significantly improves the Largest Contentful Paint (LCP) metric. This allows Next.js to apply automatic image optimizations (WebP/AVIF conversion, resizing) and preloads the critical asset before the CSS is fully parsed and applied.
**Action:** Always prefer Next.js `Image` over CSS `background-image` for critical above-the-fold assets to ensure optimal loading performance.
