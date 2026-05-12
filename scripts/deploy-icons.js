const fs = require('fs');
const path = require('path');

const iconDir = path.join(__dirname, '..', 'resources');
const assetsDir = path.join(__dirname, '..', 'ios', 'App', 'App', 'Assets.xcassets', 'AppIcon.appiconset');

if (!fs.existsSync(assetsDir)) {
  console.log('iOS assets dir not found. Run `npx cap add ios` first.');
  process.exit(0);
}

// Contents.json for Xcode
const contents = {
  images: [
    { size: '20x20', idiom: 'iphone', filename: 'icon-20@2x.png', scale: '2x' },
    { size: '20x20', idiom: 'iphone', filename: 'icon-20@3x.png', scale: '3x' },
    { size: '29x29', idiom: 'iphone', filename: 'icon-29@2x.png', scale: '2x' },
    { size: '29x29', idiom: 'iphone', filename: 'icon-29@3x.png', scale: '3x' },
    { size: '40x40', idiom: 'iphone', filename: 'icon-40@2x.png', scale: '2x' },
    { size: '40x40', idiom: 'iphone', filename: 'icon-40@3x.png', scale: '3x' },
    { size: '60x60', idiom: 'iphone', filename: 'icon-60@3x.png', scale: '3x' },
    { size: '20x20', idiom: 'ipad', filename: 'icon-20@1x.png', scale: '1x' },
    { size: '20x20', idiom: 'ipad', filename: 'icon-20@2x.png', scale: '2x' },
    { size: '29x29', idiom: 'ipad', filename: 'icon-29@1x.png', scale: '1x' },
    { size: '29x29', idiom: 'ipad', filename: 'icon-29@2x.png', scale: '2x' },
    { size: '40x40', idiom: 'ipad', filename: 'icon-40@1x.png', scale: '1x' },
    { size: '40x40', idiom: 'ipad', filename: 'icon-40@2x.png', scale: '2x' },
    { size: '76x76', idiom: 'ipad', filename: 'icon-76@1x.png', scale: '1x' },
    { size: '76x76', idiom: 'ipad', filename: 'icon-76@2x.png', scale: '2x' },
    { size: '83.5x83.5', idiom: 'ipad', filename: 'icon-83.5@2x.png', scale: '2x' },
    { size: '1024x1024', idiom: 'ios-marketing', filename: 'icon-1024.png', scale: '1x' },
  ],
  info: { version: 1, author: 'xcode' },
};

fs.writeFileSync(path.join(assetsDir, 'Contents.json'), JSON.stringify(contents, null, 2));

for (const img of contents.images) {
  const src = path.join(iconDir, img.filename);
  const dst = path.join(assetsDir, img.filename);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  }
}

console.log('Icons deployed to iOS project!');
