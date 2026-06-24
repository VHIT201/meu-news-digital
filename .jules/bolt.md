## 2026-06-24 - Isolating High-Frequency State in Monoliths
**Learning:** In this codebase, the HomePageClient acts as a large monolith. Keeping form state (typing) within this component triggers expensive full-page re-renders of multiple Framer Motion sections and SVG patterns on every keystroke.
**Action:** Always isolate high-frequency interactive states (like forms or search inputs) into dedicated sub-components to bound the re-render scope.
