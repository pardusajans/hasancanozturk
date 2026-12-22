import type { NextConfig } from 'next';

const root = process.cwd();

const nextConfig: NextConfig = {
  outputFileTracingRoot: root,
  turbopack: {
    root,
  },
};

export default nextConfig;
