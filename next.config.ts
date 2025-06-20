import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "via.placeholder.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.avancier.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/**",
      },
    ],
  },

  experimental: {
    turbo: {
      resolveAlias: {
        canvas: "./empty-module.ts",
      },
    },
  },

  // webpack: (config, { isServer }) => {
  //   // Set Agora SDKs as external dependencies
  //   config.externals = [...(config.externals || []), { "agora-electron-sdk": "commonjs2 agora-electron-sdk" }];

  //   // Handle native module imports
  //   if (!isServer) {
  //     // Alias the problematic module to our empty module
  //     config.resolve.alias["../../build/Release/agora_node_ext"] = require.resolve("./src/lib/empty-module.js");

  //     // Add fallbacks for Node.js core modules
  //     config.resolve.fallback = {
  //       ...config.resolve.fallback,
  //       fs: false,
  //       net: false,
  //       tls: false,
  //       crypto: false,
  //       os: false,
  //       path: false,
  //       stream: false,
  //       http: false,
  //       https: false,
  //       zlib: false,
  //     };
  //   }

  //   return config;
  // },
  // // Transpile the Agora SDK packages
  // transpilePackages: ["agora-rtc-sdk-ng", "agora-rtc-react"],
  // transpilePackages: ["agora-classroom-sdk", "agora-rtc-sdk-ng", "agora-rtc-react"],
};

export default nextConfig;
