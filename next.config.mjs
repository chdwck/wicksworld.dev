/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.md": {
        loaders: [
          {
            loader: "frontmatter-markdown-loader",
            options: { mode: ["react-component"] },
          },
        ],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
