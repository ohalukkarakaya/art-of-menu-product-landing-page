#!/usr/bin/env node
// Tells Bing, Yandex and the other IndexNow search engines (not Google) which pages are new or changed.
//   node tools/indexnow.mjs                      every URL in sitemap.xml
//   node tools/indexnow.mjs --since=2026-12-23   only URLs whose lastmod is that day or later
//   add --dry to list them without sending
// Run it after the push is live. The key is the <32 hex>.txt file in the site root; it is public by design.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), SITE = "https://artofmenu.com";
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1];
const file = fs.readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!file) throw new Error("no IndexNow key file in the site root");
const key = file.slice(0, -4), since = arg("since") || "";
const urlList = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map((m) => ({ loc: m[1].match(/<loc>(.*?)<\/loc>/)[1], mod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] || "" }))
  .filter((u) => u.mod.slice(0, 10) >= since).map((u) => u.loc);

console.log(`${urlList.length} URLs`);
if (process.argv.includes("--dry") || !urlList.length) { console.log(urlList.join("\n")); process.exit(0); }
const live = await fetch(`${SITE}/${file}`);
if (!live.ok || (await live.text()).trim() !== key) { console.error("The key file is not live yet. Push first, then run this again."); process.exit(1); }
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "artofmenu.com", key, keyLocation: `${SITE}/${file}`, urlList }),
});
console.log(res.status, res.ok ? "accepted" : await res.text());
process.exit(res.ok ? 0 : 1);
