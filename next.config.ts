import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/blog/:slug.mdx",
        destination: "/blog.mdx/:slug",
      },
      {
        source: "/components/:slug.mdx",
        destination: "/components.mdx/:slug",
      },
      {
        source: "/rss",
        destination: "/blog/rss",
      },
    ];
  },
};

module.exports = {
  allowedDevOrigins: ['192.168.1.73'],
}

export default nextConfig;
