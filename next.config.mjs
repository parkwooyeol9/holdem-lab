import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Worktrees keep a second lockfile above this repo. Pin tracing to this project.
  outputFileTracingRoot: root,
  async redirects() {
    return [
      ...["practice", "hand-lab", "live", "progress", "lounge", "summary"].map((p) => ({
        source: `/${p}`,
        destination: `/lab/${p}`,
        permanent: false
      })),
      { source: "/learn", destination: "/lab/train", permanent: false },
      { source: "/lab/learn", destination: "/lab/train", permanent: false },
      { source: "/culture", destination: "/", permanent: true }
    ];
  }
};

export default nextConfig;
