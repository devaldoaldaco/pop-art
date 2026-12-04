import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'src', 'assets');
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg']);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walk(fullPath);
      }
      return [fullPath];
    })
  );
  return files.flat();
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function compressToWebp(sourcePath) {
  const ext = path.extname(sourcePath).toLowerCase();
  if (!IMAGE_EXTENSIONS.has(ext)) return null;

  const targetPath = sourcePath.replace(/\.(png|jpe?g)$/i, '.webp');

  const sourceStat = await fs.stat(sourcePath);

  await sharp(sourcePath)
    .webp({ quality: 72, effort: 5 })
    .toFile(targetPath);

  const targetStat = await fs.stat(targetPath);

  return {
    sourcePath,
    targetPath,
    sourceSize: sourceStat.size,
    targetSize: targetStat.size,
  };
}

async function main() {
  const allFiles = await walk(ASSETS_DIR);
  const imageFiles = allFiles.filter((file) =>
    IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())
  );

  const results = [];
  for (const file of imageFiles) {
    const result = await compressToWebp(file);
    if (result) results.push(result);
  }

  let sourceTotal = 0;
  let targetTotal = 0;

  for (const item of results) {
    sourceTotal += item.sourceSize;
    targetTotal += item.targetSize;

    const saved = item.sourceSize - item.targetSize;
    const ratio = item.sourceSize > 0
      ? ((saved / item.sourceSize) * 100).toFixed(1)
      : '0.0';

    console.log(
      `${path.relative(ROOT, item.sourcePath)} -> ${path.relative(ROOT, item.targetPath)} | ${formatBytes(item.sourceSize)} -> ${formatBytes(item.targetSize)} (${ratio}% menos)`
    );
  }

  const totalSaved = sourceTotal - targetTotal;
  const totalRatio = sourceTotal > 0
    ? ((totalSaved / sourceTotal) * 100).toFixed(1)
    : '0.0';

  console.log('');
  console.log(`Archivos procesados: ${results.length}`);
  console.log(`Total original: ${formatBytes(sourceTotal)}`);
  console.log(`Total WebP: ${formatBytes(targetTotal)}`);
  console.log(`Ahorro total: ${formatBytes(totalSaved)} (${totalRatio}% menos)`);
}

main().catch((error) => {
  console.error('Error comprimiendo assets:', error);
  process.exitCode = 1;
});
