const DEFAULT_API_BASE_URL = 'https://giangvien.org/ceovcci-backend';

/**
 * Returns an absolute backend base URL.
 *
 * NOTE:
 * - `NEXT_PUBLIC_BASE_PATH` (e.g. `/zalo-mini-app`, `/ecommerce`) is for hosting the frontend under a sub-path.
 * - `NEXT_PUBLIC_API_BASE_URL` must point to the backend origin (optionally with a backend path),
 *   e.g. `https://giangvien.org/ceovcci-backend`.
 */
export function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  if (!raw) return DEFAULT_API_BASE_URL;

  // Guard against accidentally setting this to a frontend basePath like "/zalo-mini-app".
  if (raw.startsWith('/')) {
    // eslint-disable-next-line no-console
    console.warn(
      `[config] NEXT_PUBLIC_API_BASE_URL="${raw}" looks like a path. ` +
        `It should be an absolute backend URL (e.g. "${DEFAULT_API_BASE_URL}"). ` +
        `Falling back to "${DEFAULT_API_BASE_URL}".`,
    );
    return DEFAULT_API_BASE_URL;
  }

  return raw.replace(/\/$/, '');
}

