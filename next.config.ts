import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://formsubmit.co",
  "form-action 'self' https://formsubmit.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), accelerometer=(), gyroscope=(), interest-cohort=()",
  },
];

// The front page now carries the receptionist, the hub and the price. These older pages
// still exist in src/app; remove a line here to bring one back.
const foldedIntoFrontPage = [
  { source: "/ai-receptionist", destination: "/" },
  { source: "/about", destination: "/" },
  { source: "/pricing", destination: "/#pricing" },
  { source: "/workflow-automation", destination: "/#automations" },
  { source: "/ai-agents", destination: "/#automations" },
  { source: "/lead-gen", destination: "/#automations" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return foldedIntoFrontPage.map((r) => ({ ...r, permanent: false }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
