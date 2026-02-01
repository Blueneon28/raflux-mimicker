import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      issuer: /\.[jt]sx?$/,
      include: [
    /assets\/icons/,
    /assets\/vector/,
  ],
      use: ['@svgr/webpack'],
    })

    config.module.rules.push({
      test: /\.svg$/,
      type: 'asset/resource',
      include: /assets\/images/,
    })

    return config
  },
};

export default nextConfig;
