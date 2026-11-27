const sharp = require('sharp');

async function refineWhiteLogo() {
  const { data, info } = await sharp('public/logo-black.png')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const outBuf = Buffer.alloc(width * height * 4);

  // In logo-black:
  // - Letters "T", "OCA", "A", "í": black (RGB ~0,0,0)
  // - Plaque stand: dark grey (RGB ~40 to 60)
  // - NFC symbol: light grey/white (RGB ~220+)
  // - Background: alpha = 0

  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];

    if (a === 0) {
      outBuf[idx + 3] = 0;
      continue;
    }

    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    // Check if it's the NFC icon on the plaque (lum > 170)
    if (lum > 170) {
      // Vibrant Lime Green #B9F227
      outBuf[idx] = 185;     // #B9
      outBuf[idx + 1] = 242; // #F2
      outBuf[idx + 2] = 39;  // #27
      outBuf[idx + 3] = a;
    } 
    // Check if it's the plaque body / shadow (lum between 35 and 170)
    else if (lum >= 35 && lum <= 170) {
      // Sleek premium dark titanium/glass (#1E232A / #22262B) with subtle highlight
      outBuf[idx] = 45;
      outBuf[idx + 1] = 48;
      outBuf[idx + 2] = 52;
      outBuf[idx + 3] = a;
    }
    // Main typography (lum < 35):
    else {
      // Pure White #FFFFFF
      outBuf[idx] = 255;
      outBuf[idx + 1] = 255;
      outBuf[idx + 2] = 255;
      outBuf[idx + 3] = a;
    }
  }

  await sharp(outBuf, { raw: { width, height, channels: 4 } })
    .png()
    .toFile('public/logo-white.png');

  // Also create a test composite over #080808 background to visually inspect
  const bg = await sharp({
    create: {
      width: width + 80,
      height: height + 80,
      channels: 4,
      background: { r: 8, g: 8, b: 8, alpha: 1 }
    }
  }).png().toBuffer();

  await sharp(bg)
    .composite([{ input: 'public/logo-white.png', top: 40, left: 40 }])
    .png()
    .toFile('public/test-logo-on-dark.png');

  console.log('Logo white and test composite created');
}

refineWhiteLogo().catch(console.error);
