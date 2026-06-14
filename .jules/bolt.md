## 2026-06-14 - Isolating Form State for Homepage Performance
**Learning:** Monolithic client components that handle high-frequency state updates (like form inputs) at the root level cause expensive full-page re-renders. In a 700+ line component, this significantly impacts typing responsiveness and main-thread efficiency.
**Action:** Always extract interactive sections with localized state into standalone components to scope re-renders and improve overall page performance.
