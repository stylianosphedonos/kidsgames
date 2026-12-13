import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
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

const launcher = await sharp(icon).resize(1024, 1024).flatten({ background: "#123c38" }).png().toBuffer();
const legacy = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const foreground = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };

for (const [density, size] of Object.entries(legacy)) {
  const dir = `android/app/src/main/res/mipmap-${density}`;
  mkdirSync(dir, { recursive: true });
  await sharp(launcher).resize(size, size).png().toFile(`${dir}/ic_launcher.png`);
  await sharp(launcher).resize(size, size).png().toFile(`${dir}/ic_launcher_round.png`);
}

for (const [density, size] of Object.entries(foreground)) {
  const dir = `android/app/src/main/res/mipmap-${density}`;
  const inner = Math.round(size * (72 / 108));
  const logo = await sharp(launcher).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#123c38" } })
    .composite([{ input: logo, gravity: "centre" }])
    .png()
    .toFile(`${dir}/ic_launcher_foreground.png`);
}

const splashes = {
  drawable: [480, 800],
  "drawable-port-mdpi": [320, 480],
  "drawable-port-hdpi": [480, 800],
  "drawable-port-xhdpi": [720, 1280],
  "drawable-port-xxhdpi": [960, 1600],
  "drawable-port-xxxhdpi": [1280, 1920],
  "drawable-land-mdpi": [480, 320],
  "drawable-land-hdpi": [800, 480],
  "drawable-land-xhdpi": [1280, 720],
  "drawable-land-xxhdpi": [1600, 960],
  "drawable-land-xxxhdpi": [1920, 1280],
};

for (const [folder, [width, height]] of Object.entries(splashes)) {
  const dir = `android/app/src/main/res/${folder}`;
  mkdirSync(dir, { recursive: true });
  await sharp(splash)
    .resize(width, height, { fit: "contain", background: "#f3efe4" })
    .png()
    .toFile(`${dir}/splash.png`);
}

mkdirSync("store/play", { recursive: true });
await sharp(launcher).resize(512, 512).png().toFile("store/play/icon-512.png");

const frog = icon.toString().replace(/<rect[^>]*\/>/, "");
const feature = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <rect width="1024" height="500" fill="#123c38"/>
  <g transform="translate(78,106) scale(6)">${frog.replace(/<\/?svg[^>]*>/g, "")}</g>
  <text x="430" y="230" fill="#fff7ea" font-family="Nunito, Avenir Next, Helvetica Neue, sans-serif" font-size="84" font-weight="800">smartfrog</text>
  <text x="434" y="292" fill="#efb325" font-family="Nunito, Avenir Next, Helvetica Neue, sans-serif" font-size="30" font-weight="700">γλώσσα και μαθηματικά</text>
</svg>`;
await sharp(Buffer.from(feature)).png().toFile("store/play/feature-graphic.png");
