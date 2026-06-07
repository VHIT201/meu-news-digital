# Bolt's Journal - Critical Learnings Only

## 2025-05-14 - [Environment Variable Validation Blocking Builds]
**Learning:** This codebase uses Zod for environment variable validation in `src/utils/env-config.ts`. A production build (`pnpm build`) will fail if required variables like `NEXT_PUBLIC_TMS_BUFFER` or `NEXT_PUBLIC_TMS_SECRET` are missing from the environment, even if they aren't directly used in the path being optimized.
**Action:** Always ensure required environment variables are present (even as dummy values) before attempting to verify optimizations with a production build.

## 2025-05-14 - [LCP Optimization with Next.js Image]
**Learning:** Replacing CSS `background-image` with Next.js `Image` component (with `priority`) significantly improves LCP by allowing the browser to discover and prioritize the image earlier than it would if it were buried in a CSS rule.
**Action:** Prioritize using Next.js `Image` for hero backgrounds and above-the-fold content instead of CSS `background-image`.
