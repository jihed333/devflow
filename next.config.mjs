/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: ['odoo.local', 'openproject.local', 'authentic.local', 'devflow.local'],
}
export default nextConfig
