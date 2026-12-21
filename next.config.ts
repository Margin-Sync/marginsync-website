import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Old addresses that search results and earlier links still point at. */
  /**
   * The interactive demo (public/demo) is the app's real UI with sample data.
   * It already answers everything locally; this makes that a guarantee: the
   * browser refuses any network request from it (connect-src 'self'), so no
   * button in the demo can reach Supabase, Notion or anything else.
   */
  async headers() {
    return [
      {
        source: "/demo/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self'",
          },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
  async redirects() {
    return [{ source: "/limitations", destination: "/roadmap", permanent: true }];
  },
};

export default nextConfig;
