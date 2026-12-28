import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root,
  },
  async redirects() {
    // Link antigo do deck continua funcionando depois da troca de marca.
    return [{ source: "/embraer/slides", destination: "/dkf-digital/slides", permanent: false }];
  },
};

export default nextConfig;
