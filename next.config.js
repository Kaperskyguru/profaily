/** @type {import('next').NextConfig} */
/**
 * Same security headers as the app (frontend/next.config.js). The landing page
 * has no forms and no auth, so there is nothing here the app doesn't already do.
 */
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

/**
 * Where the screenshots and recordings are served from once they live on Cloudflare R2
 * (e.g. https://assets.useprofaily.com). Unset, they are served from /public as before.
 * The bucket holds the contents of public/assets at its root, so /assets/blog/x.jpg is
 * ASSET_BASE/blog/x.jpg. Every existing /assets/... link, in pages, markdown, structured
 * data and sent emails, keeps working because it is redirected.
 */
const ASSET_BASE = (process.env.ASSET_BASE || "").replace(/\/$/, "");

const nextConfig = {
  async redirects() {
    return [
      ...(ASSET_BASE ? [{ source: "/assets/:path*", destination: `${ASSET_BASE}/:path*`, permanent: false }] : []),
      // The pre-launch page is gone; old links to it go home.
      { source: "/waitlist", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*", permanent: true },
      { source: "/:path*.html", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      /* The recordings, stills and logos change rarely (a recording that changes gets a new ?v= in its URL), so a repeat visit on a poor
         connection is served from the browser's own cache and revalidated in the background. */
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
    ];
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

module.exports = nextConfig;
