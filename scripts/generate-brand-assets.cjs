const sharp = require('sharp');
const fs = require('fs');

async function generateLogos() {
  const { data, info } = await sharp('Tocaaí Logo.jpeg')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;

  // Let's create an RGBA buffer for:
  // 1. Dark logo on transparent background (for light sections like "Como Funciona")
  // 2. White logo on transparent background (for dark sections like Header, Hero, Footer)
  
  const bufBlack = Buffer.alloc(width * height * 4);
  const bufWhite = Buffer.alloc(width * height * 4);

  // Gradient background detection:
  // The background is a radial or linear gradient between RGB ~220 and 255.
  // The logo marks are black (#000000 or close) and the stand is dark grey (#222 to #333) with NFC waves around #E0E0E0.
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 3;
      const outIdx = (y * width + x) * 4;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // Distance from white/light background
      // Light background is > 215
      if (lum > 215) {
        // Transparent
        bufBlack[outIdx + 3] = 0;
        bufWhite[outIdx + 3] = 0;
      } else {
        // Smooth alpha edge between 195 and 215
        let alpha = 255;
        if (lum > 195) {
          alpha = Math.round(255 * (1 - (lum - 195) / 20));
        }

        // 1. Dark logo: original colors
        bufBlack[outIdx] = r;
        bufBlack[outIdx + 1] = g;
        bufBlack[outIdx + 2] = b;
        bufBlack[outIdx + 3] = alpha;

        // 2. White logo on dark background:
        // Text and stand inversion/styling:
        // If it's near-black (text "TOCA", "A", "i"), make it crisp white #FFFFFF
        if (lum < 70) {
          bufWhite[outIdx] = 255;
          bufWhite[outIdx + 1] = 255;
          bufWhite[outIdx + 2] = 255;
          bufWhite[outIdx + 3] = alpha;
        } else if (lum >= 70 && lum < 185) {
          // Plaque body or NFC wave detail
          // If it's the plaque body (#20 to #60):
          // In dark mode, give the plaque an elegant glass/acrylic tinted look (#1A1A1A or #2A2A2A) with lime accent for NFC
          if (r > 160 && g > 160 && b > 160) {
            // NFC waves (they were light grey on the dark plaque!)
            // Make them vibrant Lime Green #B9F227!
            bufWhite[outIdx] = 185;     // #B9
            bufWhite[outIdx + 1] = 242; // #F2
            bufWhite[outIdx + 2] = 39;  // #27
            bufWhite[outIdx + 3] = 255;
          } else {
            // Plaque surface
            bufWhite[outIdx] = Math.min(255, Math.round(r * 1.5 + 40));
            bufWhite[outIdx + 1] = Math.min(255, Math.round(g * 1.5 + 40));
            bufWhite[outIdx + 2] = Math.min(255, Math.round(b * 1.5 + 40));
            bufWhite[outIdx + 3] = alpha;
          }
        } else {
          bufWhite[outIdx] = 255;
          bufWhite[outIdx + 1] = 255;
          bufWhite[outIdx + 2] = 255;
          bufWhite[outIdx + 3] = alpha;
        }
      }
    }
  }

  // Crop to bounding box with padding
  const padding = 40;
  const cropLeft = Math.max(0, 274 - padding);
  const cropTop = Math.max(0, 339 - padding);
  const cropWidth = Math.min(width - cropLeft, (1275 - 274) + padding * 2);
  const cropHeight = Math.min(height - cropTop, (1186 - 339) + padding * 2);

  // Save black transparent
  await sharp(bufBlack, { raw: { width, height, channels: 4 } })
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png()
    .toFile('public/logo-black.png');

  // Save white transparent (with lime NFC accent)
  await sharp(bufWhite, { raw: { width, height, channels: 4 } })
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png()
    .toFile('public/logo-white.png');

  // Also pure white version
  const bufPureWhite = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const a = bufBlack[i * 4 + 3];
    bufPureWhite[i * 4] = 255;
    bufPureWhite[i * 4 + 1] = 255;
    bufPureWhite[i * 4 + 2] = 255;
    bufPureWhite[i * 4 + 3] = a;
  }
  await sharp(bufPureWhite, { raw: { width, height, channels: 4 } })
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png()
    .toFile('public/logo-pure-white.png');

  console.log('Logos generated successfully in public/');
}

generateLogos().catch(console.error);
