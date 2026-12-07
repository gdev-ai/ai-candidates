import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

// Applied to every response. The app is never meant to be framed, and every
// page is behind sign-in, so the strictest framing/referrer settings cost
// nothing. (No full CSP yet: Next inline scripts would need nonces.)
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse", "mammoth"],
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

// Enables "use workflow" / "use step" (src/workflows) and the
// /.well-known/workflow/ endpoints (excluded in the middleware matcher).
export default withWorkflow(nextConfig);
