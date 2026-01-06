/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Fix for undici and other Node.js packages
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        undici: false,
      };
    }
    return config;
  },
  // Exclude undici from being transpiled
  transpilePackages: [],
  experimental: {
    serverComponentsExternalPackages: ['undici'],
  },
}

module.exports = nextConfig