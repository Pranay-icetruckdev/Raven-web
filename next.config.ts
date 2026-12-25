import fs from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

const monorepoRoot = path.resolve(__dirname, '../..');
const hasMonorepoNext = fs.existsSync(path.join(monorepoRoot, 'node_modules/next/package.json'));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  ...(hasMonorepoNext ? { turbopack: { root: monorepoRoot } } : {}),
};

export default nextConfig;
