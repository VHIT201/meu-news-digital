## 2026-06-23 - State Isolation in Monolithic Clients
**Learning:** In large monolithic client components like `HomePageClient.tsx` (>40KB), high-frequency state updates (e.g., form inputs) trigger expensive re-renders of the entire page, including complex sections and animations. This causes visible typing lag and high CPU usage.
**Action:** Always isolate high-frequency state (forms, filters, search bars) into dedicated sub-components to keep re-renders local and the main page responsive.
