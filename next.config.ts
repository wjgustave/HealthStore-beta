import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Lock this app as Turbopack root so a stray ~/package-lock.json does not become the workspace root. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  turbopack: {
    root: projectRoot,
  },
  // Serve the generated reference sites (scripts/reference/build.tsx) at their bare entry points.
  async rewrites() {
    return [
      { source: "/DS", destination: "/DS/index.html" },
      { source: "/DS/", destination: "/DS/index.html" },
      // The sitemap lives at /sitemap, outside the design-system reference.
      { source: "/sitemap", destination: "/sitemap/index.html" },
      { source: "/sitemap/", destination: "/sitemap/index.html" },
      { source: "/templates", destination: "/templates/index.html" },
      { source: "/templates/", destination: "/templates/index.html" },
    ];
  },
  async redirects() {
    return [
      // Supplier onboarding now lives inside the Supplier portal.
      { source: "/supplier-onboard", destination: "/supplier-portal", permanent: false },
      { source: "/supplier-onboard/:path*", destination: "/supplier-portal", permanent: false },
      // Product pages were regrouped and renamed.
      { source: "/apps/:slug/the-problem", destination: "/apps/:slug", permanent: false },
      { source: "/apps/:slug/local-impact", destination: "/apps/:slug/local-impact-and-value", permanent: false },
      { source: "/apps/:slug/local-value-worth", destination: "/apps/:slug/local-impact-and-value", permanent: false },
      { source: "/apps/:slug/nhs-experience", destination: "/apps/:slug/peer-and-patient-experience", permanent: false },
      { source: "/apps/:slug/how-to-buy", destination: "/apps/:slug/procurement", permanent: false },
      { source: "/apps/:slug/funding-levers", destination: "/apps/:slug", permanent: false },
      { source: "/funding", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
