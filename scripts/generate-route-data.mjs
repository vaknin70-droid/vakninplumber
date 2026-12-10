/**
 * מייצר route-data.json מה-TypeScript source files.
 * רץ לפני ה-prerender.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

// ── parse TypeScript data files with simple regex ────────────────────────────

function extractSlugs(filePath, arrayName) {
  const src = fs.readFileSync(filePath, "utf-8");
  const slugs = [];
  const re = /slug:\s*["']([^"']+)["']/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    slugs.push(m[1]);
  }
  return slugs;
}

function extractArticles(filePath) {
  const src = fs.readFileSync(filePath, "utf-8");
  const articles = [];
  // match pairs of categorySlug + slug (categorySlug always comes before slug in the object)
  const blockRe = /\{[^}]*?categorySlug:\s*["']([^"']+)["'][^}]*?slug:\s*["']([^"']+)["'][^}]*?\}/gs;
  let m;
  while ((m = blockRe.exec(src)) !== null) {
    articles.push({ cat: m[1], slug: m[2] });
  }
  // fallback: also try slug before categorySlug
  const blockRe2 = /\{[^}]*?slug:\s*["']([^"']+)["'][^}]*?categorySlug:\s*["']([^"']+)["'][^}]*?\}/gs;
  while ((m = blockRe2.exec(src)) !== null) {
    articles.push({ cat: m[2], slug: m[1] });
  }
  // deduplicate
  const seen = new Set();
  return articles.filter(a => {
    const key = `${a.cat}/${a.slug}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const dataDir = path.join(rootDir, "src", "data");

const cities     = extractSlugs(path.join(dataDir, "cities.ts"));
const services   = extractSlugs(path.join(dataDir, "services.ts"));
const blogs      = extractSlugs(path.join(dataDir, "blog.ts"));
const technology = extractSlugs(path.join(dataDir, "technology.ts"));

// categories from articles.ts
const articlesSrc = fs.readFileSync(path.join(dataDir, "articles.ts"), "utf-8");
const catRe = /slug:\s*["']([^"']+)["']/g;
// parse categories array
const catBlockMatch = articlesSrc.match(/export const categories[^=]*=\s*\[([\s\S]*?)\];/);
const categories = [];
if (catBlockMatch) {
  const re = /slug:\s*["']([^"']+)["']/g;
  let m;
  while ((m = re.exec(catBlockMatch[1])) !== null) {
    categories.push(m[1]);
  }
}

const articles = extractArticles(path.join(dataDir, "articles.ts"));

const data = { cities, services, categories, articles, blogs, technology };

fs.writeFileSync(
  path.join(__dirname, "route-data.json"),
  JSON.stringify(data, null, 2),
  "utf-8"
);

console.log(`✅ route-data.json:`);
console.log(`   ערים: ${cities.length}, שירותים: ${services.length}, קטגוריות: ${categories.length}, מאמרים: ${articles.length}, בלוג: ${blogs.length}, טכנולוגיה: ${technology.length}`);
