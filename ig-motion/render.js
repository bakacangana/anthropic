// Render index.html frame by frame to out/reels.mp4 (1080x1920, 30fps).
// Put your own clips in ugc/1.mp4, ugc/2.mp4, ugc/3.mp4 to replace the placeholders.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

(async () => {
  const only = process.argv[2]; // optional: a single time in seconds -> PNG still
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.loadUGC());
  if (only !== undefined) {
    await page.evaluate(t => window.render(t), Number(only));
    await page.screenshot({ path: path.join(__dirname, 'out', `still-${only}.png`) });
    await browser.close(); return;
  }
  const { FPS, DUR } = await page.evaluate(() => ({ FPS: window.FPS, DUR: window.DUR }));
  const out = path.join(__dirname, 'out', 'reels.mp4');
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out],
    { stdio: ['pipe', 'ignore', 'inherit'] });
  const n = Math.round(FPS * DUR);
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.render(t), i / FPS);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('wrote', out);
})();
