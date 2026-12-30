// Uji ekspor pratinjau area tanpa memasukkan rute noindex ke gerbang SEO publik.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const output = new URL("../out/", import.meta.url);
const html = (path) => readFileSync(new URL(`${path.slice(1)}index.html`, output), "utf8");
const site = "https://pasangcctv.my.id";
const hub = "/area/";
const city = "/area/bekasi/";
const previews = [
  [city, "Kota Bekasi"],
  [`${city}bekasi-barat/`, "Bekasi Barat"],
  [`${city}bekasi-timur/`, "Bekasi Timur"],
];
const sitemap = readFileSync(new URL("sitemap.xml", output), "utf8");
const hubHtml = html(hub);
assert.ok(sitemap.includes(`<loc>${site}${hub}</loc>`));
assert.ok(hubHtml.includes('id="wilayah-detail"'));
assert.ok(hubHtml.includes('id="tipe-bangunan"'));
// Hub tidak menautkan ke pratinjau selama masih noindex (keputusan pemilik 2026-12-30).
assert.ok(!hubHtml.includes(`href="${city}"`));
for (const name of ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"]) {
  assert.match(hubHtml, new RegExp(`<h3[^>]*>${name}</h3>`));
}
function findIndexes(path) {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    return entry.isDirectory() ? findIndexes(child) : entry.name === "index.html" ? [child] : [];
  });
}
const areaDir = fileURLToPath(new URL("area/", output));
const exported = findIndexes(areaDir).map((file) => `/area/${file.slice(areaDir.length).replaceAll("\\", "/").replace(/index\.html$/, "")}`);
assert.deepEqual(exported.sort(), [hub, ...previews.map(([path]) => path)].sort());

for (const [path, label] of previews) {
  const source = html(path);
  assert.match(source, /<meta name="robots" content="noindex(?:, follow)?"\s*\/?>/);
  assert.ok(source.includes(`rel="canonical" href="${site}${path}"`));
  assert.ok(!sitemap.includes(`<loc>${site}${path}</loc>`));
  assert.match(source, new RegExp(`<h1[^>]*>Area Layanan (?:<!-- -->)?${label}</h1>`));
  const breadcrumb = [...source.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1])).find((item) => item["@type"] === "BreadcrumbList");
  const expected = ["Beranda", "Area Layanan", "Kota Bekasi", ...(path !== city ? [label] : [])];
  assert.deepEqual(breadcrumb?.itemListElement.map((entry) => entry.name), expected);
  assert.equal(breadcrumb.itemListElement.at(-1).item, `${site}${path}`);
  assert.ok(source.includes(`href="${hub}"`));
  const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  for (const resource of ["/paket-cctv/", "/harga-pasang-cctv/", "/blog/perbedaan-cctv-2mp-dan-5mp/"]) {
    assert.ok(main.includes(`href="${resource}"`));
    assert.ok(html(resource).length > 0);
  }
  if (path !== city) {
    assert.ok(main.includes(`href="${city}"`));
    const nearby = main.match(/<section\b[^>]*aria-labelledby="area-sekitar"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    const sibling = previews.slice(1).find(([candidate]) => candidate !== path)?.[0];
    assert.ok(nearby.includes(`href="${sibling}"`));
    assert.ok(!nearby.includes(`href="${path}"`));
  } else {
    for (const [district] of previews.slice(1)) assert.ok(main.includes(`href="${district}"`));
    assert.ok(!main.includes('aria-labelledby="area-sekitar"'));
  }
}
console.log("Pratinjau area lolos: hanya tiga rute, breadcrumb, canonical, noindex, dan tidak masuk sitemap.");
