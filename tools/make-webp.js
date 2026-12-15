/*
    Writes the smaller WebP copies of the photos that build.js offers to browsers:
    images/<name>.<hash>-<width>.webp. The JPEG files stay as they are.

    <hash> is taken from the source JPEG. After a photo is replaced, its old
    copies no longer match, so the site shows the new JPEG (without WebP) until
    this script runs again. That way an old photo is never published.

    Needs cwebp (macOS: brew install webp). Run it with `node tools/make-webp.js`.
*/

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { photoHash } = require('../build.js');

const imagesDir = path.resolve(__dirname, '..', 'images');

// Widths follow the data-webp-sizes values in index.html, for 1x to 3x screens.
const photos = {
    'tatsiana-mobility': { widths: [400, 600, 840, 933], quality: 80 },
    'tatsiana-about-handstand': { widths: [320, 480, 720, 933], quality: 80 },
    'tatsiana-offer': { widths: [420, 660, 1000, 1400], quality: 80 },
    'tatsiana-hero': { widths: [360, 660, 1000, 1200], quality: 80 },
    // App screenshots contain small text, so they keep a higher quality.
    'app-trainingsplan': { widths: [320, 500, 740], quality: 85 },
    'app-ernaehrung': { widths: [320, 500, 740], quality: 85 },
    'app-uebung': { widths: [320, 500, 740], quality: 85 }
};

Object.entries(photos).forEach(([name, { widths, quality }]) => {
    const source = path.join(imagesDir, `${name}.jpg`);
    const hash = photoHash(source);

    // Copies of an earlier version of this photo are no longer used.
    const copyPattern = new RegExp(`^${name}\\.[0-9a-f]{8}-\\d+\\.webp$`);
    fs.readdirSync(imagesDir)
        .filter((file) => copyPattern.test(file))
        .forEach((file) => fs.rmSync(path.join(imagesDir, file)));

    widths.forEach((width) => {
        const target = path.join(imagesDir, `${name}.${hash}-${width}.webp`);
        execFileSync('cwebp', ['-quiet', '-q', String(quality), '-m', '6', '-resize', String(width), '0', source, '-o', target]);
        console.log(`${path.basename(target)}  ${Math.round(fs.statSync(target).size / 1024)} KB`);
    });
});
