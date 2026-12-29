import type { NextConfig } from 'next';
import path from 'node:path';

const config: NextConfig = {
  // A separate npm project lives above this repository on some machines.
  turbopack: { root: path.resolve(__dirname, '../..') },
  devIndicators: false,
};

export default config;
