/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  images: {
    unoptimized: true,
  },
  // Disable React strict mode for better compatibility with AppsInToss
  reactStrictMode: false,
  // Ensure trailing slashes are consistent
  trailingSlash: true,
  // Base path configuration (if needed for AppsInToss)
  // basePath: '',
}

export default nextConfig
