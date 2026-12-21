// Packs the website's code runners for the app's web views: npm run engine
const path = require('path');
const fs = require('fs');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '../..');
const pack = () =>
  esbuild
    .build({
      entryPoints: [path.join(__dirname, 'entry.ts')],
      bundle: true,
      write: false,
      minify: true,
      format: 'iife',
      // The oldest iPhone software Expo supports.
      target: 'safari16',
      charset: 'utf8',
      legalComments: 'none',
      alias: { '@': path.join(root, '../frontend') },
      tsconfigRaw: {},
    })
    .then((r) => {
      // It sits inside a <script>, so nothing in it may look like the end of one.
      const js = r.outputFiles[0].text.trim().replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
      return `/* Packed from scripts/engine/entry.ts and frontend/lib/code: npm run engine */\nexport const ENGINE_JS = ${JSON.stringify(js)};\n`;
    });
module.exports = pack;

if (require.main === module)
  pack().then((text) => {
    fs.writeFileSync(path.join(root, 'src/lib/code/engine.generated.ts'), text);
    console.log(`engine: ${Math.round(text.length / 1024)} KB`);
  });
