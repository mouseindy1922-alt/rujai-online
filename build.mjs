import sharp from 'sharp';
for (const n of [192, 512]) await sharp('icon.svg').resize(n, n).png().toFile(`public/icon-${n}.png`);
await sharp('icon-small.svg').resize(48, 48).png().toFile('public/icon-48.png');
