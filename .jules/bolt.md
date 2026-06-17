## 2025-05-15 - Hero Image LCP Optimization
**Learning:** Using CSS `background-image` for hero sections is a common performance anti-pattern in Next.js. It misses out on automatic image optimization, prioritization, and correct sizing.
**Action:** Always prefer the Next.js `<Image />` component with `priority`, `fill`, and `sizes="100vw"` for full-width hero backgrounds to significantly improve LCP.
