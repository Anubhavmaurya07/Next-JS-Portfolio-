/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Read by yearsOfExperience (src/lib/site.ts), so the server and browser
  // agree on the date the figures were worked out.
  env: { BUILD_TIME: new Date().toISOString() },
  // Sample websites are plain HTML in public/samples/<name>/index.html.
  // This serves them at the short address /samples/<name>.
  async rewrites() {
    return [
      { source: "/samples/:name", destination: "/samples/:name/index.html" },
    ];
  },
  // /services became /freelance (the page to send clients). Permanent, so
  // search engines move the old address's standing to the new one.
  async redirects() {
    return [{ source: "/services", destination: "/freelance", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
