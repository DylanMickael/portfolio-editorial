// Static export: every page is pre-rendered to HTML in dist/ and served by Cloudflare Pages.
export default {
  output: 'export',
  distDir: process.env.NEXT_DIST || '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
