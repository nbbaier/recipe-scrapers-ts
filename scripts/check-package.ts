#!/usr/bin/env bun

/**
 * Verify the packed package works for consumers. Run `bun run build` first.
 *
 * Installs the tarball into an empty project, then checks that:
 * - every entry file named in package.json was published
 * - `import` and `require` both load it in Node
 * - its types resolve for ESM and CJS consumers
 */

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import pkg from "../package.json";

const ROOT = join(import.meta.dirname, "..");
const TSC = join(ROOT, "node_modules/typescript/bin/tsc");
const consumer = mkdtempSync(join(tmpdir(), "check-package-"));

function run(command: string, args: string[], cwd = consumer): void {
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

const USAGE = `
const urls: string[] = getSupportedUrls();
if (urls.length === 0) throw new Error("No scrapers registered");
`;

try {
  run("bun", ["pm", "pack", "--destination", consumer, "--quiet"], ROOT);
  const tarball = readdirSync(consumer).find((file) => file.endsWith(".tgz"));
  if (!tarball) {
    throw new Error("bun pm pack produced no tarball");
  }

  writeFileSync(join(consumer, "package.json"), '{"private":true}');
  run("npm", ["install", "--no-audit", "--no-fund", `./${tarball}`]);

  for (const file of [pkg.main, pkg.module, pkg.types]) {
    if (!existsSync(join(consumer, "node_modules", pkg.name, file))) {
      throw new Error(`package.json references ${file}, which isn't published`);
    }
  }

  writeFileSync(
    join(consumer, "esm.mts"),
    `import { getSupportedUrls } from "${pkg.name}";${USAGE}`
  );
  writeFileSync(
    join(consumer, "cjs.cts"),
    `import lib = require("${pkg.name}");\nconst { getSupportedUrls } = lib;${USAGE}`
  );
  // Type-checks both consumers and emits esm.mjs and cjs.cjs. Unlike nodenext,
  // node18 rejects ESM types served to `require`.
  run("node", [
    TSC,
    ...["--module", "node18", "--target", "es2022"],
    ...["--strict", "--skipLibCheck"],
    ...["esm.mts", "cjs.cts"],
  ]);
  run("node", ["esm.mjs"]);
  run("node", ["cjs.cjs"]);

  console.log(`✅ ${pkg.name} loads and type-checks via import and require.`);
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
