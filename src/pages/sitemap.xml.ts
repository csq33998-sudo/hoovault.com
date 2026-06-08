import { articles } from "@/data/articles";
import { categories } from "@/data/categories";

const site = "https://hoovault.com";

const staticPages = ["", "finds", "blog", "shopping", "shipping", "spreadsheet"];

const urls = [
  ...staticPages.map((path) => ({
    loc: path ? `${site}/${path}/` : `${site}/`,
    priority: path === "" ? "1.0" : "0.8",
  })),
  ...categories.map((category) => ({
    loc: `${site}/category/${category.slug}/`,
    priority: "0.7",
  })),
  ...articles.map((article) => ({
    loc: `${site}/blog/${article.slug}/`,
    lastmod: article.date,
    priority: "0.6",
  })),
];

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
${url.lastmod ? `    <lastmod>${url.lastmod}</lastmod>\n` : ""}
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
