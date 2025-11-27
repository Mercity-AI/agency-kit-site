import type { NextConfig } from "next";

// For production builds, run Velite inline
// For development, run `pnpm velite:dev` in a separate terminal for hot reload
const isBuild = process.argv.indexOf("build") !== -1;
if (!process.env.VELITE_STARTED && isBuild) {
  process.env.VELITE_STARTED = "1";
  import("velite").then((m) => m.build({ clean: true }));
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
