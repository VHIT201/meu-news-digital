## 2026-06-08 - [GPU Acceleration for Marquee Animations]
**Learning:** In high-fidelity landing pages with multiple marquee animations, the main thread can become a bottleneck during complex scrolls or interactions. Using `will-change: transform` proactively promotes these elements to their own compositor layers.
**Action:** Always check for infinite CSS animations using `transform` and consider adding `will-change: transform` to offload rendering to the GPU, especially on media-heavy pages.
