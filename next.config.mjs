/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS || false;
const repository = process.env.GITHUB_REPOSITORY || "";
const repoName = repository.split("/")[1] || "";
const basePath = isGithubActions ? `/${repoName}` : "";
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  output: isDev ? undefined : "export",
  trailingSlash: true,
  experimental: {
    devtoolSegmentExplorer: false
  },
  images: {
    unoptimized: true
  },
  basePath,
  assetPrefix: basePath || undefined,
  webpack: (config, { dev }) => {
    if (dev) {
      // Work around unstable filesystem cache corruption on some Windows setups.
      config.cache = false;
    }
    return config;
  }
};

export default nextConfig;
