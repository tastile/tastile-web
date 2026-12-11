import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'docs/design/key-visual-2026-12/value-study/references');
const executablePath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  ['motion-ai-task-manager.png', 'https://www.usemotion.com/features/ai-task-manager'],
  ['motion-pricing.png', 'https://www.usemotion.com/pricing'],
  ['skedpal-home.png', 'https://www.skedpal.com/'],
  ['skedpal-pricing.png', 'https://www.skedpal.com/pricing'],
  ['skedpal-time-maps.png', 'https://docs.skedpal.com/time-maps/introduction-to-time-maps'],
  ['sunsama-daily-planning.png', 'https://www.sunsama.com/features/daily-planning'],
  ['sunsama-pricing-manifesto.png', 'https://help.sunsama.com/docs/billing/pricing-manifesto/'],
  ['structured-home.png', 'https://structured.app/'],
  ['tiimo-home.png', 'https://www.tiimoapp.com/'],
  ['tiimo-focus.png', 'https://www.tiimoapp.com/product/focus'],
];

const browser = await chromium.launch({ executablePath, headless: true });
for (const [name, url] of pages) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(5000);
    await page.screenshot({ path: path.join(outDir, name), fullPage: false });
    console.log(`captured ${name}`);
  } catch (error) {
    console.warn(`failed ${name}: ${error.message}`);
  } finally {
    await page.close();
  }
}
await browser.close();
