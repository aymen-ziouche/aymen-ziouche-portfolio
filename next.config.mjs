/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // short links for sharing: straight to the right part of the page
    return [
      // one address only: the vercel.app copy competes with the real domain in search results
      { source: "/:path*", has: [{ type: "host", value: "aymen-ziouche-portfolio.vercel.app" }], destination: "https://ziouche.dev/:path*", permanent: true },
      { source: "/hire", destination: "/#teams", permanent: false },
      { source: "/build", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
