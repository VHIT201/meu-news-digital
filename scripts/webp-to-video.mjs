/**
 * Convert animated WebP → MP4 + WebM
 * Usage: node scripts/webp-to-video.mjs
 */
import sharp from "sharp";
import { execSync } from "child_process";
import { mkdirSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INPUT   = path.join(__dirname, "../public/videos/banner-video.webp");
const FRAMES  = path.join(__dirname, "../public/videos/_frames");
const FFMPEG  = "C:\\Users\\Van Hoang\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-8.1-full_build\\bin\\ffmpeg.exe";

mkdirSync(FRAMES, { recursive: true });

console.log("🔍 Reading animated WebP frames...");
const img = sharp(INPUT, { animated: true });
const meta = await img.metadata();

console.log(`  Pages: ${meta.pages}, Size: ${meta.width}x${meta.pageHeight || meta.height}`);
const fps = meta.delay ? Math.round(1000 / meta.delay[0]) : 25;
console.log(`  FPS detected: ${fps}`);

// Extract each frame as PNG
for (let i = 0; i < meta.pages; i++) {
  const framePath = path.join(FRAMES, `frame_${String(i).padStart(4, "0")}.png`);
  await sharp(INPUT, { animated: false, page: i })
    .resize({ width: Math.min(meta.width, 1920), withoutEnlargement: true })
    .png()
    .toFile(framePath);
  if (i % 20 === 0) process.stdout.write(`  Frame ${i}/${meta.pages}\r`);
}
console.log(`\n✅ Extracted ${meta.pages} frames`);

const framePattern = path.join(FRAMES, "frame_%04d.png").replace(/\\/g, "/");
const mp4Out  = "d:/ceo-vcci-frontend/public/videos/hero-bg.mp4";
const webmOut = "d:/ceo-vcci-frontend/public/videos/hero-bg.webm";

// ── MP4 (H.264) ──
console.log("\n🎬 Encoding MP4 (H.264)...");
execSync(
  `"${FFMPEG}" -framerate ${fps} -i "${framePattern}" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -an -movflags +faststart "${mp4Out}" -y`,
  { stdio: "inherit" }
);

// ── WebM (VP9) — smaller ──
console.log("\n🎬 Encoding WebM (VP9)...");
execSync(
  `"${FFMPEG}" -framerate ${fps} -i "${framePattern}" -c:v libvpx-vp9 -crf 35 -b:v 0 -an "${webmOut}" -y`,
  { stdio: "inherit" }
);

console.log("\n✅ Done!");
console.log(`   MP4:  public/videos/hero-bg.mp4`);
console.log(`   WebM: public/videos/hero-bg.webm`);

// Cleanup frames
execSync(`rmdir /s /q "${FRAMES}"`, { shell: "cmd.exe" });
console.log("🧹 Cleaned up temp frames");
