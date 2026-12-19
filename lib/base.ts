/** Sub-path when hosted under a folder (e.g. GitHub Pages preview). Empty in production. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const withBase = (p: string) => `${BASE_PATH}${p}`;
