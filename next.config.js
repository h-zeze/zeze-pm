/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  output: 'export',
  trailingSlash: true,
  // 本地用 127.0.0.1 打开时，允许 dev 资源跨源加载（否则 chunk 被 403，页面只剩骨架）
  allowedDevOrigins: ['127.0.0.1'],
};

module.exports = nextConfig;
