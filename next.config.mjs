/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable Turbopack by default in Next.js 16 (which uses it by default for `next dev`).
  // This ensures webpack is used instead, which is more stable on Windows.
};
export default nextConfig;
