import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
export default function nextConfig(phase) {
  return { reactStrictMode: true, output: "export", distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next" };
}
