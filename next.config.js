/** @type {import('next').NextConfig} */
// GitHub Pages 部署到仓库子路径 /ai-copy-inspiration-
const repoPath = '/ai-copy-inspiration-'

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: repoPath,
  assetPrefix: repoPath,
  images: { unoptimized: true },
}

module.exports = nextConfig