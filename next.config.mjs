/** @type {import('next').NextConfig} */
const pages = process.env.GH_PAGES === "1";
const base = pages ? "/Workbae" : "";

const nextConfig = {
  // GitHub Pages preview: static export under /Workbae (see scripts/build-pages.sh)
  ...(pages ? { output: "export", basePath: base, trailingSlash: true } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_STATIC_PREVIEW: pages ? "1" : "" },
  reactStrictMode: true,
  devIndicators: { buildActivity: false, appIsrStatus: false },
  images: pages ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  experimental: { optimizePackageImports: ["@react-three/drei", "framer-motion"] },
};
export default nextConfig;
