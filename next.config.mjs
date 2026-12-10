/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Turbopack's build cache stores every build env var, secrets included, in
    // .next/cache (which Netlify keeps between builds and secret-scans). Off so
    // secrets never get written to disk; builds compile from scratch instead.
    turbopackFileSystemCacheForBuild: false,
  },
  // Alias URLs, permanently redirected so search engines consolidate on one page.
  async redirects() {
    return [
      { source: "/cbt-software-for-schools", destination: "/cbt-for-schools", permanent: true },    ];
  },
  images: {
    // Serve modern formats; the optimizer picks the smallest the browser supports.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
