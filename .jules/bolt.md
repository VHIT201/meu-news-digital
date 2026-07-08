## 2025-01-24 - Homepage Performance & State Isolation
**Learning:** Large monolithic client components (e.g., `HomePageClient.tsx` at >800 lines) with high-frequency state (form inputs) cause significant performance degradation because React reconciles the entire tree on every keystroke. Additionally, using CSS `background-image` for Hero sections misses out on `next/image` optimizations like LCP priority and automatic resizing.

**Action:** Always isolate form state into dedicated sub-components. For Hero backgrounds, use `next/image` with `priority`, `fill`, and `object-cover` instead of CSS background properties. Add `will-change: transform` to CSS animations to ensure GPU acceleration.
