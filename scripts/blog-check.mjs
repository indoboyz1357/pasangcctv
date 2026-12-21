// Uji data blog tanpa menambah artikel uji ke hasil ekspor.
// Jalankan setelah build: node scripts/blog-check.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../content/blog.ts", import.meta.url), "utf8");
const exports = {};
runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { exports });
const { ARTICLES, articlePath, blogPagePath, blogSitemapEntries, blogStaticParams, resolveBlogRoute, getBlogPage, relatedArticles } = exports;

const draft = ARTICLES.find((item) => item.status === "draft");
assert.ok(draft, "Draf teknis tidak ditemukan di data blog");
assert.ok(!blogSitemapEntries().some(({ path }) => path === articlePath(draft.slug)));
assert.ok(!getBlogPage(1).articles.some(({ slug }) => slug === draft.slug));
assert.equal(resolveBlogRoute(["halaman", "1"]), null);
assert.equal(resolveBlogRoute(["halaman", "02"]), null);
assert.equal(resolveBlogRoute(["tidak-ada"]), null);

const fixtures = Array.from({ length: 19 }, (_, index) => ({
  slug: `uji-${String(index + 1).padStart(2, "0")}`,
  date: `2026-12-${String(index + 1).padStart(2, "0")}`,
  status: "published",
  category: "Uji",
}));
const input = [...fixtures, { ...draft, category: "Uji" }];
assert.equal(blogPagePath(1), "/blog/");
assert.equal(blogPagePath(2), "/blog/halaman/2/");
assert.equal(getBlogPage(1, input).articles[0].slug, "uji-19");
assert.equal(getBlogPage(1, input).articles.length, 9);
assert.equal(resolveBlogRoute(["halaman", "2"], input).listing.articles[0].slug, "uji-10");
assert.equal(getBlogPage(3, input).articles[0].slug, "uji-01");
assert.equal(resolveBlogRoute(["halaman", "4"], input), null);
assert.equal(blogStaticParams(input).filter(({ segments }) => segments.length === 2).length, 2);
assert.equal(blogSitemapEntries(input).length, fixtures.length);
assert.ok(relatedArticles(fixtures[0], input).every(({ slug }) => slug !== fixtures[0].slug && slug !== draft.slug));
assert.throws(() => blogStaticParams([draft, draft]), /duplikat/);
assert.throws(() => blogStaticParams([{ ...draft, slug: "halaman" }]), /dicadangkan/);

const out = new URL("../out/", import.meta.url);
const html = (path) => readFileSync(new URL(`${path.slice(1)}index.html`, out), "utf8");
const sitemap = readFileSync(new URL("sitemap.xml", out), "utf8");
const path = articlePath(draft.slug);
assert.match(html(path), /<meta name="robots" content="noindex(?:, follow)?"\s*\/?>/);
assert.ok(html(path).includes(`rel="canonical" href="https://pasangcctv.my.id${path}"`));
assert.ok(!html("/blog/").includes(path));
assert.ok(!sitemap.includes(path));
assert.ok(sitemap.includes("<loc>https://pasangcctv.my.id/blog/</loc>"));
for (const entry of blogSitemapEntries()) {
  const source = html(entry.path);
  assert.ok(sitemap.includes(`<loc>https://pasangcctv.my.id${entry.path}</loc>`));
  assert.ok(source.includes(`rel="canonical" href="https://pasangcctv.my.id${entry.path}"`));
  assert.doesNotMatch(source, /<meta name="robots" content="[^\"]*noindex/);
  for (const type of ["Article", "BreadcrumbList", "FAQPage"]) {
    assert.ok(source.includes(`"@type":"${type}"`), `${entry.path}: schema ${type} tidak ditemukan`);
  }
}
for (const { slug } of getBlogPage(1).articles) {
  assert.ok(html("/blog/").includes(`href="${articlePath(slug)}"`));
}
if (getBlogPage(1).totalPages === 1) assert.ok(!existsSync(new URL("blog/halaman/2/index.html", out)));
console.log("Pemeriksaan blog lolos: pagination, Baca juga, canonical, sitemap, dan pengecualian draf.");
