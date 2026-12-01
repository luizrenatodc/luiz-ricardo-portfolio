// Gera as capas dos projetos (projetos/<slug>/capa.png e .jpg) e o currículo em PDF.
// Uso: npm run gerar           (tudo)
//      npm run gerar -- cv     (só o currículo)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";
import { capas } from "../src/capas.mjs";
import { curriculo } from "../src/curriculo.mjs";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const navegador = process.env.CHROME ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const soCv = process.argv.includes("cv");

const browser = await puppeteer.launch({ executablePath: navegador, headless: true });
const page = await browser.newPage();

if (!soCv) {
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1 });
  for (const [slug, html] of Object.entries(capas)) {
    const pasta = join(raiz, "projetos", slug);
    mkdirSync(pasta, { recursive: true });
    await page.setContent(html(), { waitUntil: "load" });
    await page.evaluateHandle("document.fonts.ready");
    await page.screenshot({ path: join(pasta, "capa.png") });
    await page.screenshot({ path: join(pasta, "capa.jpg"), type: "jpeg", quality: 88 });
    console.log("capa:", slug);
  }
}

mkdirSync(join(raiz, "curriculo"), { recursive: true });
const htmlCv = join(raiz, "curriculo", "index.html");
writeFileSync(htmlCv, curriculo());
await page.goto(pathToFileURL(htmlCv).href, { waitUntil: "networkidle0" });
await page.evaluateHandle("document.fonts.ready");
await page.pdf({ path: join(raiz, "Curriculo-Luiz-Ricardo.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.5 });
await page.screenshot({ path: join(raiz, "curriculo", "preview.png"), fullPage: true });
await browser.close();
console.log("ok: Curriculo-Luiz-Ricardo.pdf");
