import type { NextConfig } from "next";

// Planorah Security is served at https://www.planorahtechnologies.com/security/.
// `npm run build` writes a static export to out/, which the main site's build (../web)
// copies into its own out/security/ so both deploy as one site.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/security",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
