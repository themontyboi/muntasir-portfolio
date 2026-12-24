import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "muntasir-portfolio-eight\\.vercel\\.app" }],
        destination: "https://muntasirhasan.dev/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
