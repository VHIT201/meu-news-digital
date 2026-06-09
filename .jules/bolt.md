## 2026-06-09 - Optimize Hero LCP with Next.js Image
**Learning:** In Next.js App Router, using CSS `background-image` for hero sections prevents the framework from optimizing and preloading the image, which negatively impacts Largest Contentful Paint (LCP).
**Action:** Replace CSS `background-image` with Next.js `Image` component using the `priority` property and `fill` layout for all above-the-fold hero sections.
