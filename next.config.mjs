/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // short links for sharing: straight to the right part of the page
    return [
      { source: "/hire", destination: "/#teams", permanent: false },
      { source: "/build", destination: "/#businesses", permanent: false },
    ];
  },
};

export default nextConfig;
