import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Lock this app as Turbopack root so a stray ~/package-lock.json does not become the workspace root. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/**
 * Old resource library URLs → Guidance and resources, both relative to /resources.
 * Each anchor is the id of the matching h2 on the new page. The section pages and
 * "Clinician onboarding guidance" have no replacement, so they go to the first page.
 */
const resourceLibraryRedirects: [from: string, to: string][] = [
  ["preparing-to-recommend/what-the-nhs-healthstore-is", "/what-nhs-healthstore-is-and-how-it-works#what-the-nhs-healthstore-is"],
  ["preparing-to-recommend/using-nhs-healthstore", "/what-nhs-healthstore-is-and-how-it-works#using-nhs-healthstore"],
  ["guidance/nhs-10-year-health-plan", "/why-the-nhs-is-using-digital-therapeutics#alignment-with-the-nhs-10-year-health-plan"],
  ["during-appointment/why-nhs-england-advocates-dtx", "/why-the-nhs-is-using-digital-therapeutics#why-nhs-england-is-an-advocate-of-digital-therapeutics-dtx"],
  ["during-appointment/how-dtx-improve-outcomes", "/why-the-nhs-is-using-digital-therapeutics#how-digital-therapeutics-dtx-improve-patient-outcomes"],
  ["guidance/dtx-evidence", "/evidence-that-digital-therapeutics-work"],
  ["prior-to-appointment/self-management-and-remote-care", "/self-management-remote-management-and-remote-monitoring"],
  ["preparing-to-recommend/embedding-dtx-into-a-pathway", "/building-a-digital-therapeutic-into-a-pathway#embedding-digital-therapeutics-dtx-into-a-service-or-pathway"],
  ["prior-to-appointment/ardens-templates", "/updating-ardens-templates"],
  ["preparing-to-recommend/identifying-suitable-patients", "/identifying-suitable-patients"],
  ["preparing-to-recommend/introducing-dtx-to-patients", "/introducing-a-digital-therapeutic-to-a-patient#how-to-introduce-digital-therapeutics-dtx-to-your-patients"],
  ["during-appointment/clinical-software-integration", "/prescribing-and-what-happens-next"],
  ["prior-to-appointment/patient-challenges", "/overcoming-barriers-to-using-digital-therapeutics#recognition-of-the-challenges-patients-might-have"],
  ["during-appointment/overcoming-barriers", "/overcoming-barriers-to-using-digital-therapeutics#overcoming-barriers-to-using-digital-therapeutics-dtx"],
  ["after-appointment/clinical-responsibility", "/clinical-responsibility-and-escalation#clinical-responsibility"],
  ["after-appointment/continued-access-to-alternative-care", "/if-a-patient-chooses-not-to-use-a-digital-therapeutic#continued-access-to-alternative-care"],
  ["preparing-to-recommend/case-studies-and-best-practice", "/case-studies-and-best-practice"],
  ["guidance/understanding-digital-capabilities", "/case-studies-and-best-practice#find-ways-of-understanding-patients-digital-capabilities"],
  ["guidance/targeted-human-support", "/case-studies-and-best-practice#using-targeted-human-support-to-enable-digital-inclusion"],
  ["guidance/local-partners-digital-inclusion", "/case-studies-and-best-practice#utilising-local-partners-and-third-sector-organisations-to-help-deliver-digital-inclusion-work"],
  ["during-appointment/what-is-expected-of-patients", "/case-studies-and-best-practice#make-it-clear-what-is-expected-of-patients-and-keep-it-simple"],
  ["preparing-to-recommend/clinician-onboarding-guidance", ""],
  ["guidance", ""],
  ["preparing-to-recommend", ""],
  ["prior-to-appointment", ""],
  ["during-appointment", ""],
  ["after-appointment", ""],
];

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  turbopack: {
    root: projectRoot,
  },
  // Serve the standalone, static design-system reference (public/DS) at the bare /DS entry point.
  async rewrites() {
    return [
      { source: "/DS", destination: "/DS/index.html" },
      { source: "/DS/", destination: "/DS/index.html" },
      { source: "/DS/Audits", destination: "/DS/Audits/index.html" },
      { source: "/DS/Audits/", destination: "/DS/Audits/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/DS/Report-v:slug", destination: "/DS/Audits/Report-v:slug/index.html", permanent: true },
      { source: "/DS/Report-v:slug/", destination: "/DS/Audits/Report-v:slug/index.html", permanent: true },
      { source: "/DS/Report-v:slug/index.html", destination: "/DS/Audits/Report-v:slug/index.html", permanent: true },
      // Funding index is off for now — may come back later.
      { source: "/funding", destination: "/", permanent: false },
      { source: "/funding-index", destination: "/", permanent: false },
      { source: "/funding-index/:path*", destination: "/", permanent: false },
      ...resourceLibraryRedirects.map(([from, to]) => ({
        source: `/resources/${from}`,
        destination: `/resources${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
