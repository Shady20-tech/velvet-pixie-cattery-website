/**
 * Runs `next build` / `next start` against the local demo stub, so the demo
 * needs no .env file and no shell-specific syntax:
 *
 *   npm run demo:build
 *   npm run demo:start        (PORT defaults to 3000)
 */

import { spawn } from "node:child_process";

const command = process.argv[2] ?? "start";
const port = process.env.PORT ?? "3000";

const env = {
  ...process.env,
  NEXT_PUBLIC_SUPABASE_URL: process.env.DEMO_SUPABASE_URL ?? "http://localhost:54321",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "demo-anon-key",
  SUPABASE_SERVICE_ROLE_KEY: "demo-service-role-key",
  NEXT_DIST_DIR: ".next-demo",
  // Uploads go to .demo-media on disk and come back through /api/media.
  DEMO_MODE: "1",
};

const args = command === "build" ? ["next", "build"] : ["next", "start", "-p", port];
const child = spawn("npx", args, { stdio: "inherit", env });

child.on("exit", (code) => process.exit(code ?? 0));
