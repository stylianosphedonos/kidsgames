import { copyFileSync, readFileSync } from "node:fs";
import sharp from "sharp";

const icon = readFileSync(new URL("../assets/icon.svg", import.meta.url));
const mark = await sharp(icon).resize(640, 640).png().toBuffer();
const appIcon = "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png";
const splash = "assets/splash.png";

await sharp(icon).resize(1024, 1024).flatten({ background: "#123c38" }).png().toFile("assets/icon.png");
await sharp(icon).resize(1024, 1024).flatten({ background: "#123c38" }).png().toFile(appIcon);
await sharp(icon).resize(180, 180).flatten({ background: "#123c38" }).png().toFile("public/apple-touch-icon.png");
await sharp(icon).resize(192, 192).flatten({ background: "#123c38" }).png().toFile("public/icon-192.png");
await sharp(icon).resize(512, 512).flatten({ background: "#123c38" }).png().toFile("public/icon-512.png");
await sharp({
  create: { width: 2732, height: 2732, channels: 3, background: "#f3efe4" },
})
  .composite([{ input: mark, gravity: "centre" }])
  .png()
  .toFile(splash);

for (const name of ["splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"]) {
  copyFileSync(splash, `ios/App/App/Assets.xcassets/Splash.imageset/${name}`);
}
