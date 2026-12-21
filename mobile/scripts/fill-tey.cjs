/**
 * The website's welcome drawing of Tey has see-through eyes and mouth. In the
 * app he stands in front of skies and suns, so they're filled with the same
 * glow his other poses have. Run once after copying that drawing in again.
 */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(require.resolve('playwright', { paths: [path.resolve(__dirname, '../../frontend')] }));
const dir = path.resolve(__dirname, '../assets/tey');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const file of ['welcome.webp']) {
    const at = path.join(dir, file);
    const [url, filled] = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height);
      const w = c.width;
      const seen = new Uint8Array(w * c.height);
      const todo = [];
      const visit = (x, y) => {
        const i = y * w + x;
        if (x < 0 || y < 0 || x >= w || y >= c.height || seen[i] || d.data[i * 4 + 3] > 235) return;
        seen[i] = 1;
        todo.push(x, y);
      };
      for (let x = 0; x < w; x++) visit(x, 0), visit(x, c.height - 1);
      for (let y = 0; y < c.height; y++) visit(0, y), visit(w - 1, y);
      while (todo.length) {
        const y = todo.pop();
        const x = todo.pop();
        visit(x + 1, y), visit(x - 1, y), visit(x, y + 1), visit(x, y - 1);
      }
      let filled = 0;
      for (let i = 0; i < seen.length; i++) {
        const a = d.data[i * 4 + 3] / 255;
        // Only his face: the gaps beside his arms and legs are sky.
        if (seen[i] || a === 1 || i > w * c.height * 0.37) continue;
        [140, 240, 255].forEach((v, k) => (d.data[i * 4 + k] = Math.round(d.data[i * 4 + k] * a + v * (1 - a))));
        d.data[i * 4 + 3] = 255;
        filled++;
      }
      g.putImageData(d, 0, 0);
      return [c.toDataURL('image/webp', 0.95), filled];
    }, `data:image/webp;base64,${fs.readFileSync(at, 'base64')}`);
    fs.writeFileSync(at, Buffer.from(url.split(',')[1], 'base64'));
    console.log(file, `${filled} pixels filled`);
  }
  await browser.close();
})();
