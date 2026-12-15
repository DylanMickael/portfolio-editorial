// Static export into dist/, served by Cloudflare Pages exactly as before.
export default {
  output: 'export',
  distDir: process.env.NEXT_DIST || '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
