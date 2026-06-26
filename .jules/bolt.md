## 2025-05-15 - [Component Extraction for Performance]
**Learning:** Isolating high-frequency state (form inputs) from large parent components significantly reduces unnecessary re-renders in React.
**Action:** Always consider extracting forms or interactive elements with localized state into their own components to maintain performance as pages grow.

## 2025-05-15 - [GPU Acceleration for Animations]
**Learning:** For continuous animations like marquees, `will-change: transform` helps the browser optimize rendering by using the GPU.
**Action:** Apply `will-change: transform` to marquee containers or other frequent animation targets.
