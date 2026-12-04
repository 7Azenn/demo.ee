/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production"

const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  "'wasm-unsafe-eval'",
  ...(isDev ? ["'unsafe-eval'"] : []),
  "blob:",
  "https://prod.spline.design",
  "https://*.spline.design",
  "https://unpkg.com",
  "https://www.gstatic.com",
  "https://www.googletagmanager.com",
  "https://va.vercel-scripts.com",
].join(" ")

const cspDirectives = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://prod.spline.design https://*.spline.design https://www.google-analytics.com",
  "media-src 'self' data: blob: https://prod.spline.design https://*.spline.design",
  "connect-src 'self' data: blob: https://prod.spline.design https://*.spline.design https://unpkg.com https://www.gstatic.com https://fonts.gstatic.com https://www.google-analytics.com https://region1.google-analytics.com https://vitals.vercel-insights.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ")

const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    const securityHeaders = [
      { key: "Content-Security-Policy", value: cspDirectives },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ]

    if (!isDev) {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      })
    }

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
