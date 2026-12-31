import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";

const BUCKET_NAME = process.env.CLOUDFLARE_R2_BUCKET || "wilfred-portfolio-vault";
const VAULT_ROOT = path.resolve(process.cwd(), "private", "vault");
const USE_LOCAL = process.argv.includes("--local");
const FILTER_IDX = process.argv.indexOf("--filter");
const FILTER_PREFIX =
  FILTER_IDX !== -1 && process.argv[FILTER_IDX + 1]
    ? process.argv[FILTER_IDX + 1].replaceAll("\\", "/")
    : "";

const MIME_BY_EXT = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".html": "text/html",
};

async function collectFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const files = await collectFiles(VAULT_ROOT);
  const wranglerBin = path.resolve(
    process.cwd(),
    "node_modules",
    "wrangler",
    "bin",
    "wrangler.js"
  );

  for (const filePath of files) {
    const relKey = path.relative(VAULT_ROOT, filePath).replaceAll("\\", "/");
    if (FILTER_PREFIX && !relKey.startsWith(FILTER_PREFIX)) continue;
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || "application/octet-stream";

    const args = [
      wranglerBin,
      "r2",
      "object",
      "put",
      `${BUCKET_NAME}/${relKey}`,
      "--file",
      filePath,
      "--content-type",
      contentType,
      USE_LOCAL ? "--local" : "--remote",
    ];

    let attempt = 0;
    while (attempt < 3) {
      attempt += 1;
      try {
        console.log(
          `Uploading ${relKey} -> r2://${BUCKET_NAME}/${relKey}${
            attempt > 1 ? ` (retry ${attempt})` : ""
          }`
        );
        execFileSync(process.execPath, args, {
          stdio: "inherit",
        });
        break;
      } catch (err) {
        if (attempt >= 3) throw err;
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }

  console.log(`Uploaded ${files.length} private vault files to ${BUCKET_NAME}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
