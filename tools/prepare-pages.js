// Build a clean static site for a GitHub Pages project URL.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..');
execFileSync(process.execPath, ['build.js'], { cwd: root, env: { ...process.env, MIN: '0' }, stdio: 'inherit' });
const html = fs.readFileSync(path.join(root, 'dist/dev.html'), 'utf8');
const script = /<script>([\s\S]*?)<\/script>/.exec(html);
if (!script || !html.includes('昆仑滑雪') || html.includes('id="cover"')) throw Error('Unexpected game build');
new vm.Script(script[1], { filename: 'published-game.js' });
const out = path.join(root, '_site');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
for (const name of ['tianji_vista.jpg', 'tianji_depth.jpg', 'redrock_vista.jpg']) {
  fs.copyFileSync(path.join(root, 'dist/assets', name), path.join(out, 'assets', name));
}
for (const name of ['LICENSE', 'ATTRIBUTION.md']) fs.copyFileSync(path.join(root, name), path.join(out, name));
const licenses = path.join(root, 'xhs/fonts/licenses');
if (fs.existsSync(licenses)) fs.cpSync(licenses, path.join(out, 'font-licenses'), { recursive: true });
console.log('Pages output: _site/ (live title scene, relative asset paths, licenses included)');
