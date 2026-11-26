/** Prefix a /public path with the base path (needed for the GitHub Pages preview at /Workbae). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${BASE_PATH}${p}`;
/** True on the static GitHub Pages preview, which has no server for /api/lead. */
export const STATIC_PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
