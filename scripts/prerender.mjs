import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

// ── ייבוא ה-render function מה-SSR bundle ────────────────────────────────────
// Windows requires file:// URLs for dynamic ESM imports
const ssrEntry = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
const { render } = await import(ssrEntry);

// ── כל ה-routes ──────────────────────────────────────────────────────────────
const routeData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "route-data.json"), "utf-8")
);

const staticRoutes = [
  "/",
  "/about",
  "/privacy",
  "/accessibility",
  "/knowledge",
  "/cities",
  "/services",
  "/contact",
  "/tools-hub",
  "/blog",
];

const allRoutes = [
  ...staticRoutes,
  ...routeData.cities.map((s) => `/city/${s}`),
  ...routeData.services.map((s) => `/services/${s}`),
  ...(routeData.technology || []).map((s) => `/technology/${s}`),
  ...routeData.categories.map((s) => `/knowledge/${s}`),
  ...routeData.articles.map((a) => `/knowledge/${a.cat}/${a.slug}`),
  ...routeData.blogs.map((s) => `/blog/${s}`),
];

console.log(`\n📄 מרנדר ${allRoutes.length} עמודים...\n`);

// ── טעינת ה-HTML template ────────────────────────────────────────────────────
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// ── רנדור כל route ───────────────────────────────────────────────────────────
let ok = 0;
let failed = 0;

for (const route of allRoutes) {
  try {
    const { html: appHtml, helmet } = render(route);

    // בנה head tags מה-helmet context
    let headTags = "";
    if (helmet) {
      headTags = [
        helmet.title?.toString(),
        helmet.meta?.toString(),
        helmet.link?.toString(),
        helmet.script?.toString(),
      ]
        .filter(Boolean)
        .join("\n    ");
    }

    // הזרק לתוך ה-template
    const pageHtml = template
      .replace("<!--app-head-->", headTags)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    // שמור לקובץ
    const filePath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.slice(1), "index.html");

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, pageHtml, "utf-8");
    console.log(`  ✅ ${route}`);
    ok++;
  } catch (e) {
    console.error(`  ❌ נכשל: ${route}\n     ${e.message}`);
    failed++;
  }
}

console.log(`\n🎉 סיכום: ${ok} דפים נוצרו בהצלחה. ${failed} נכשלו.`);
