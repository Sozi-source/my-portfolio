import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const VAULT_DIR = path.join(ROOT, "private", "vault");
const PREVIEWS_DIR = path.join(ROOT, "public", "assets", "previews");

const FOLDERS = ["certificates", "professional"];

function buildWatermarkSvg(width, height) {
  const stepX = 280;
  const stepY = 170;
  const texts = [];

  for (let y = -height; y < height * 2; y += stepY) {
    for (let x = -width; x < width * 2; x += stepX) {
      texts.push(
        `<text x="${x}" y="${y}" transform="rotate(-28 ${x} ${y})" fill="rgba(15,23,42,0.22)" stroke="rgba(255,255,255,0.45)" stroke-width="0.6" font-family="sans-serif" font-size="16" font-weight="700" letter-spacing="1.5">PREVIEW ONLY • WILFRED OSOZI</text>`
      );
    }
  }

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="rgba(255,255,255,0.06)" />
      ${texts.join("")}
      <rect x="16" y="${Math.max(16, height - 48)}" width="${Math.min(width - 32, 340)}" height="32" rx="8" fill="rgba(15,23,42,0.72)" />
      <text x="28" y="${Math.max(36, height - 27)}" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="600" letter-spacing="0.8">VERIFIED CREDENTIAL • PROTECTED PREVIEW</text>
    </svg>`
  );
}

async function main() {
  for (const folder of FOLDERS) {
    const srcDir = path.join(VAULT_DIR, folder);
    const outDir = path.join(PREVIEWS_DIR, folder);
    await fs.mkdir(outDir, { recursive: true });

    const files = await fs.readdir(srcDir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

      const base = path.basename(file, ext);
      const srcPath = path.join(srcDir, file);
      const outPath = path.join(outDir, `${base}.webp`);

      const resized = sharp(srcPath).rotate().resize({
        width: 720,
        withoutEnlargement: true,
      });

      const { data, info } = await resized
        .blur(0.6)
        .toBuffer({ resolveWithObject: true });

      const watermark = buildWatermarkSvg(info.width, info.height);

      await sharp(data)
        .composite([{ input: watermark, top: 0, left: 0 }])
        .webp({ quality: 62 })
        .toFile(outPath);

      console.log(`Generated watermarked preview: ${folder}/${base}.webp`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
