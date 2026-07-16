/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true }
  // Images are now served locally from /public/assets — no remote image hosts.
};

export default nextConfig;
