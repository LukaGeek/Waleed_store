/** @type {import('next').NextConfig} */

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  turbopack: {
    root: path.join(__dirname, ".."),
  },

  async redirects() {
    return [
      {
        source: "/contact",
        destination: "https://t.me/alxcheatx",
        permanent: true,
      },
      {
        source: "/helpcenter",
        destination: "https://t.me/alxcheatx",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
