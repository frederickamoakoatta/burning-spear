import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    localPatterns: [
      {
        pathname: "/slider/**",
      },
      {
        pathname: "/new/**",
        search: "",
      },
      {
        pathname: "/features/burning-spear-glastonbury.avif",
        search: "",
      },
    ],
  },
};

export default nextConfig;
