#!/usr/bin/env node
/*
 * Builds the files derived from js/articles.js: PNG thumbnails, the search index and the connections map.
 * Run from the repo root after adding or editing an explainer:  node scripts/build-feed.js
 * It no longer writes feed.json or feed.xml (removed December 2026).
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE = "https://junweiheung.github.io/junweiheung/";
const MAX_ITEMS = 30;

global.window = {};
require(path.join(ROOT, "js", "articles.js"));
const { articles } = window.BOTTLENECK;

// newest first; on the same date, the one added later wins (matches the site's ordering)
const items = [...articles].reverse().sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_ITEMS);
const abs = (rel) => new URL("html/" + rel, SITE).href;        // registry paths are relative to html/

/* ---- PNG thumbnails: the iPhone widget can't show SVG, so render each thumbnail to images/thumbs/png/<id>.png.
   Uses headless Chrome/Chromium (lets the SVG's animations finish), else rsvg-convert. Skips ones already up to date. */
const { execFileSync } = require("child_process");
const PNG_DIR = path.join(ROOT, "images", "thumbs", "png");
fs.mkdirSync(PNG_DIR, { recursive: true });
const has = (cmd) => { try { execFileSync("which", [cmd], { stdio: "ignore" }); return true; } catch { return false; } };
const chrome = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium"].find((p) => p && fs.existsSync(p))
  || ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].find(has);
// Render the thumbnail's finished frame: every CSS animation jumps straight to its end state
// (fade-ins with "forwards" end visible; looping effects drop back to their resting look).
const FINISH = "*{animation-delay:0s!important;animation-duration:0s!important;animation-iteration-count:1!important}";
function renderPng(svgPath, pngPath) {
  let src = fs.readFileSync(svgPath, "utf8");
  src = src.includes("</style>") ? src.replace("</style>", FINISH + "</style>") : src.replace(/<svg([^>]*)>/, `<svg$1><style>${FINISH}</style>`);
  const tmp = path.join(path.dirname(svgPath), `.render-${path.basename(svgPath)}`);
  fs.writeFileSync(tmp, src);
  try {
    if (chrome) {
      execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--force-prefers-reduced-motion",
        `--screenshot=${pngPath}`, "--window-size=800,450", "--virtual-time-budget=3000", "file://" + tmp], { stdio: "ignore", timeout: 60000 });
    } else if (has("rsvg-convert")) {
      execFileSync("rsvg-convert", ["-w", "800", "-h", "450", "-o", pngPath, tmp]);
    } else return false;
  } finally { fs.unlinkSync(tmp); }
  return fs.existsSync(pngPath) && fs.statSync(pngPath).size > 2000;   // a blank render is tiny
}
const pngFor = {};
items.forEach((a) => {
  const svg = path.join(ROOT, "html", a.thumb), png = path.join(PNG_DIR, a.id + ".png");
  if (!fs.existsSync(svg)) return;
  const fresh = fs.existsSync(png) && fs.statSync(png).mtimeMs >= fs.statSync(svg).mtimeMs;
  let ok = fresh;
  if (!fresh) { try { ok = renderPng(svg, png); } catch (e) { ok = false; } }
  if (ok) pngFor[a.id] = `${SITE}images/thumbs/png/${a.id}.png`;
  else console.warn(`warning: no PNG thumbnail for "${a.id}" (install Chrome/Chromium or rsvg-convert)`);
});
console.log(`PNG thumbnails checked: ${Object.keys(pngFor).length} of ${items.length}`);

// the site search index is built from the same registry, so keep it in step
require("./build-search.js");

// and the connections map
require("./build-graph.js");
