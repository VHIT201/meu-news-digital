## 2025-05-15 - State Isolation in Large Monolithic Clients
**Learning:** In large client-side components (like the 800+ line HomePageClient), high-frequency state updates (e.g., text input) trigger expensive re-renders of the entire component tree, negatively impacting "Interaction to Next Paint" (INP).
**Action:** Isolate high-frequency state into dedicated sub-components to restrict React's reconciliation work and ensure snappy user interactions.
