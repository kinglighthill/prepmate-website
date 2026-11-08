/** @type {import('next').NextConfig} */
const nextConfig = {
  // Alias URLs, permanently redirected so search engines consolidate on one page.
  async redirects() {
    return [
      { source: "/cbt-software-for-schools", destination: "/cbt-for-schools", permanent: true },
    ];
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
