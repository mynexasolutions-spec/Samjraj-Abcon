/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  poweredByHeader: false,
  images: {
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "ik.imagekit.io" },
      { protocol: "https", hostname: "*.imagekit.io" },
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  }, // Next 16 only allows the qualities listed here
  // search engines should see one address: samrajacservice.com -> www.samrajacservice.com
  // (keep "www" as the primary domain at the host too, otherwise the two redirects would loop)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "samrajacservice.com" }],
        destination: "https://www.samrajacservice.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
