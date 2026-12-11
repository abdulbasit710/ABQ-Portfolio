import type { NextConfig } from 'next';
const nextConfig: NextConfig = { outputFileTracingRoot: process.cwd(), trailingSlash: true, agentRules: false, experimental: { agentUpgrade: false } };
export default nextConfig;
