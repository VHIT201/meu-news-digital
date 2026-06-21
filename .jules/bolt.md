## 2025-06-21 - Isolated High-Frequency State in Monolith components

**Learning:** Large client-side monoliths like `HomePageClient.tsx` (43KB) suffer from performance degradation when they contain high-frequency state updates like form inputs. Every keystroke in a contact form triggers a full re-render of the entire 43KB component tree, including expensive sections and animations, even if they are not affected by the form state.

**Action:** Always isolate form state and other high-frequency local state into dedicated sub-components. This confines the re-renders to a small component tree, significantly improving typing responsiveness and reducing overall CPU/memory pressure during user interaction.
