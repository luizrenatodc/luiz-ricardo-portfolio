// Prints do site (index.html) em desktop e celular, para conferência visual.
// Uso: node scripts/prints.mjs  ->  prints/desktop.png e prints/celular.png
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true });
const page = await browser.newPage();
mkdirSync(join(raiz, "prints"), { recursive: true });

for (const [nome, w, h, m] of [["desktop", 1440, 900, true], ["celular", 390, 844, false]]) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: !m, hasTouch: !m });
  await page.goto(pathToFileURL(join(raiz, "index.html")).href, { waitUntil: "load" });
  await page.evaluateHandle("document.fonts.ready");
  // mostra tudo e carrega as imagens preguiçosas
  await page.evaluate(async () => {
    document.querySelectorAll(".rv").forEach((e) => e.classList.add("on"));
    document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
  });
  await new Promise((r) => setTimeout(r, 1200));
  const larg = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(nome, "largura da página:", larg, larg > w ? "ROLAGEM HORIZONTAL!" : "ok");
  await page.screenshot({ path: join(raiz, "prints", `${nome}.png`), fullPage: true });
}
await browser.close();
