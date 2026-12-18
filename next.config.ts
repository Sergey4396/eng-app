import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  // Статический хостинг Timeweb отдаёт /trainer/ из out/trainer/index.html,
  // поэтому каждый маршрут экспортируем как отдельную папку с index.html.
  trailingSlash: true,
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
