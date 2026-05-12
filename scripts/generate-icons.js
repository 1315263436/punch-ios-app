const sharp = require('sharp');
const path = require('path');

const sizes = {
  'icon-20@1x': 20,
  'icon-20@2x': 40,
  'icon-20@3x': 60,
  'icon-29@1x': 29,
  'icon-29@2x': 58,
  'icon-29@3x': 87,
  'icon-40@1x': 40,
  'icon-40@2x': 80,
  'icon-40@3x': 120,
  'icon-60@3x': 180,
  'icon-76@1x': 76,
  'icon-76@2x': 152,
  'icon-83.5@2x': 167,
  'icon-1024': 1024,
};

const accent = '#FF5A3C';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1024" y2="1024">
      <stop offset="0%" stop-color="#FF5A3C"/>
      <stop offset="100%" stop-color="#FF2D55"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" rx="230" fill="url(#bg)"/>
  <text x="512" y="640" text-anchor="middle" fill="white" font-size="420" font-family="sans-serif" font-weight="bold">打</text>
</svg>`;

const outputDir = path.join(__dirname, '..', 'resources');
const fs = require('fs');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

async function generate() {
  for (const [name, size] of Object.entries(sizes)) {
    const png = await sharp(Buffer.from(svg))
      .resize(size, size)
      .png()
      .toBuffer();
    
    const filePath = path.join(outputDir, `${name}.png`);
    fs.writeFileSync(filePath, png);
    console.log(`  ${name}.png (${size}x${size})`);
  }
}

generate().then(() => console.log('Icons generated!')).catch(console.error);
