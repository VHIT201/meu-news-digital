## 2025-05-15 - [Bypassing Environment Variable Validation During Build]
**Learning:** The project uses Zod to strictly validate environment variables (like `NEXT_PUBLIC_TMS_BUFFER` and `NEXT_PUBLIC_TMS_SECRET`) in `src/utils/env-config.ts`. Production builds and development servers will fail if these are missing, even if the current task doesn't use them.
**Action:** Use dummy values (`NEXT_PUBLIC_TMS_BUFFER=dummy NEXT_PUBLIC_TMS_SECRET=dummy`) when running `pnpm build` or `pnpm dev` in environments where real secrets are not available.
