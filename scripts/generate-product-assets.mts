import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { UseCaseVisual } from "../src/features/marketing/ui/UseCaseVisual";

const OUT_DIR = join(import.meta.dir, "..", "public", "assets", "product");
const DIST_DIR = join(import.meta.dir, "..", "site", "dist");

type Locale = "en" | "ja";

// Representative execution-control captures. These raster assets are the public
// representative image and social/OG rendering. They are captured from the
// static public page so the committed image matches the shipped composition
// instead of a divergent mock.
const siteBuild = Bun.spawnSync({
  cmd: ["bun", "scripts/build-site.mts"],
  stdout: "inherit",
  stderr: "inherit",
});
if (siteBuild.exitCode !== 0) {
  throw new Error(`site build failed with exit code ${siteBuild.exitCode}`);
}

const useCaseMarkup = {
  en: renderToStaticMarkup(createElement(UseCaseVisual, { lang: "en" })),
  ja: renderToStaticMarkup(createElement(UseCaseVisual, { lang: "ja" })),
} as const;

function useCasePreviewHtml(locale: Locale): string {
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/site.css"></head><body class="font-sans antialiased" style="margin:0;background:var(--background)"><div style="width:min(1152px,100%);margin:0 auto">${useCaseMarkup[locale]}</div></body></html>`;
}

const staticServer = Bun.serve({
  port: 0,
  fetch(request) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/usecase-preview/en" || pathname === "/usecase-preview/ja") {
      const locale = pathname.endsWith("/ja") ? "ja" : "en";
      return new Response(useCasePreviewHtml(locale), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (pathname.endsWith("/")) pathname += "index.html";
    else if (!pathname.includes(".")) pathname += "/index.html";
    const filePath = join(DIST_DIR, pathname);
    if (!existsSync(filePath)) return new Response("not found", { status: 404 });
    return new Response(Bun.file(filePath));
  },
});

const captureBrowser = await chromium.launch({ headless: true });
try {
  for (const locale of ["en", "ja"] as const) {
    const suffix = locale === "ja" ? "-ja" : "";
    const page = await captureBrowser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`http://127.0.0.1:${staticServer.port}${locale === "ja" ? "/ja/" : "/"}`, { waitUntil: "networkidle" });
    await page.screenshot({ path: join(OUT_DIR, `product-first-view${suffix}.png`) });
    await page.goto(`http://127.0.0.1:${staticServer.port}/usecase-preview/${locale}`, { waitUntil: "networkidle" });
    await page.locator("figure").first().screenshot({ path: join(OUT_DIR, `product-usecase${suffix}.png`) });
    await page.close();

    const mobilePage = await captureBrowser.newPage({ viewport: { width: 390, height: 844 } });
    await mobilePage.goto(`http://127.0.0.1:${staticServer.port}${locale === "ja" ? "/ja/" : "/"}`, { waitUntil: "networkidle" });
    await mobilePage.screenshot({ path: join(OUT_DIR, `product-first-view-mobile${suffix}.png`) });
    await mobilePage.goto(`http://127.0.0.1:${staticServer.port}/usecase-preview/${locale}`, { waitUntil: "networkidle" });
    await mobilePage.locator("figure").first().screenshot({ path: join(OUT_DIR, `product-usecase-mobile${suffix}.png`) });
    await mobilePage.close();

    const source = readFileSync(join(OUT_DIR, `product-usecase${suffix}.png`)).toString("base64");
    const ogPage = await captureBrowser.newPage({ viewport: { width: 1200, height: 675 } });
    await ogPage.setContent(`<!doctype html><html><body style="margin:0;background:#f7f8f8;position:relative;overflow:hidden"><img alt="" src="data:image/png;base64,${source}" style="position:absolute;left:24px;top:42px;width:1152px;height:auto;display:block" /></body></html>`);
    await ogPage.waitForTimeout(100);
    await ogPage.screenshot({ path: join(OUT_DIR, `product-usecase-og${suffix}.png`) });
    await ogPage.close();
  }
} finally {
  await captureBrowser.close();
  staticServer.stop(true);
}
console.log("generated first-view, product-usecase PNGs, and product-usecase-og PNGs");
