/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a ready-to-host site to ./out
  // (Vercel, Netlify, GitHub Pages, any static host).
  output: "export",
  // Images in /public/moli are already optimised WebP, so no image server is needed.
  images: { unoptimized: true },
  reactStrictMode: true,
  // GitHub Pages under a sub-path, e.g. https://user.github.io/moli :
  // basePath: "/moli",
};

export default nextConfig;
