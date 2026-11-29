#!/usr/bin/env node
/**
 * Build the single-file server used by the curl installer (`--stdio`).
 *
 * ## How this differs from `bundle.mjs`
 *
 * `bundle.mjs` builds the npm artifact and deliberately leaves
 * `@modelcontextprotocol/sdk` external: npm installs it, and vendoring a third
 * party's code into a published package is worse for security updates and
 * licensing.
 *
 * A curl download has no package manager to install that dependency, so this
 * artifact inlines everything. It exists only as a release asset — nothing is
 * published to npm from this file — which is why the trade-off reverses here.
 *
 * Output:
 *   dist/siftbeam-mcp.mjs         runnable with `node dist/siftbeam-mcp.mjs`
 *   dist/siftbeam-mcp.mjs.sha256  checked by install.sh before it is used
 */

import { build } from "esbuild";
import { createHash } from "node:crypto";
import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outFile = join(root, "dist", "siftbeam-mcp.mjs");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

await build({
  entryPoints: [join(root, "src", "main.ts")],
  outfile: outFile,
  bundle: true,
  platform: "node",
  target: "node20",
  format: "esm",
  logLevel: "warning",
  // Nothing external: a curl user has no node_modules for a bare import to
  // resolve against.
  define: { __MCP_VERSION__: JSON.stringify(pkg.version) },
});

const body = readFileSync(outFile, "utf8");
if (!body.startsWith("#!")) {
  writeFileSync(outFile, `#!/usr/bin/env node\n${body}`);
}
try {
  chmodSync(outFile, 0o755);
} catch {
  // Windows has no meaningful exec bit; install.sh runs it through `node`.
}

const bytes = readFileSync(outFile);
const hash = createHash("sha256").update(bytes).digest("hex");
writeFileSync(
  `${outFile}.sha256`,
  `${hash}  siftbeam-mcp.mjs\n`,
);

console.log(
  `standalone -> dist/siftbeam-mcp.mjs (${(bytes.length / 1024).toFixed(1)} kB)`,
);
console.log(`sha256 ${hash}`);
