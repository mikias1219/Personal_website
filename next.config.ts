import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  experimental: { cpus: 2 },
  // The CV used to live at this path; keep old shared links working.
  async redirects() {
    return [
      { source: "/MikiasAbate-CV.pdf", destination: "/Mikias_Abate_CV.pdf", permanent: true },
    ];
  },
};
export default config;
