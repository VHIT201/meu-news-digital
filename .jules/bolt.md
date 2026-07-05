## 2025-01-24 - High-frequency state in monolith components
**Learning:** The `HomePageClient.tsx` is a large (~800 lines, 43KB) monolith component. Including high-frequency state (like a contact form) directly in this component causes the entire page (including complex hero sections and animations) to re-render on every keystroke, leading to noticeable input lag and wasted CPU cycles.
**Action:** Always isolate interactive sections with local state (forms, filters, toggles) into dedicated sub-components to keep re-renders local and minimize React's reconciliation work.
