/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // If deploying to GitHub Pages under a repo path (not a custom domain
  // or a <username>.github.io root repo), uncomment and set these:
  // basePath: "/your-repo-name",
  // assetPrefix: "/your-repo-name/",
};

export default nextConfig;
