export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Helper to get the correct asset path with BASE_PATH prefix
 */
export const getAssetPath = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}`;
};
