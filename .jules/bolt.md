## 2025-05-15 - Isolate high-frequency state in large components
**Learning:** In large Next.js client components (e.g., 800+ lines, 40KB+), keeping form state or other high-frequency local state in the parent causes expensive full-page re-renders on every keystroke, leading to input lag.
**Action:** Extract form state and logic into standalone child components to scope React reconciliation and improve UI responsiveness.
