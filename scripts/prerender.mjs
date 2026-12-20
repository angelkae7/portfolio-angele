// Writes the French content into index.html so the page reads complete before any script runs.
// Run after editing data.js or i18n.js: node scripts/prerender.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { console };
vm.createContext(ctx);
for (const f of ["assets/js/data.js", "assets/js/i18n.js", "assets/js/templates.js"]) {
  let src = readFileSync(path.join(root, f), "utf8");
  if (f.endsWith("i18n.js")) src = src.replace(/document\.documentElement\.lang = getLang\(\);\s*$/, "");
  vm.runInContext(src.replace(/^const (portfolioData|translations) =/m, "globalThis.$1 ="), ctx);
}
const { portfolioData, translations, PortfolioTemplates: T } = ctx;
const lang = "fr";
const tr = translations[lang];
const ordered = [...portfolioData.projects.filter((p) => p.slug === "relier-les-vies"), ...portfolioData.projects.filter((p) => p.slug !== "relier-les-vies")];
const blocks = {
  experiences: [...portfolioData.experiences].reverse().map((e, i) => T.timelineItem(e, lang, i)).join(""),
  projects: ordered.map((p, i) => T.workCard(p, lang, i)).join(""),
  tools: tr.skillGroups.map((g, i) => T.toolGroup(g, i)).join(""),
  "about.p1": tr.about.p1,
};
const file = path.join(root, "index.html");
let html = readFileSync(file, "utf8");
for (const [key, value] of Object.entries(blocks)) {
  const k = key.replace(".", "\\.");
  const paired = new RegExp(`<!-- prerender:${k} -->[\\s\\S]*?<!-- /prerender:${k} -->`);
  const single = new RegExp(`<!-- prerender:${k} -->`);
  const out = `<!-- prerender:${key} -->${value}<!-- /prerender:${key} -->`;
  if (paired.test(html)) html = html.replace(paired, out);
  else if (single.test(html)) html = html.replace(single, out);
  else throw new Error(`marker missing: ${key}`);
}
writeFileSync(file, html);
console.log("prerendered", Object.keys(blocks).join(", "));
