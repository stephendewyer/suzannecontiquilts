const posts = [
  {visible: true, title: "Joy to the World Baby Quilt", slug: "joy-to-the-world-baby-quilt", updatedAt: "04-April-2023"},
  {visible: true, title: "Idaho", slug: "idaho", updatedAt: "04-April-2023"},
  {visible: true, title: "New England", slug: "new-england", updatedAt: "04-April-2023"},
  {visible: true, title: "Tennessee", slug: "tennessee", updatedAt: "04-April-2023"},
  {visible: true, title: "Utah", slug: "utah", updatedAt: "04-April-2023"},
  {visible: true, title: "Savannah", slug: "savannah", updatedAt: "04-April-2023"},
  {visible: true, title: "Iowa", slug: "iowa", updatedAt: "04-April-2023"},
  {visible: true, title: "New York", slug: "new-york", updatedAt: "04-April-2023"},
  {visible: true, title: "Maine", slug: "maine", updatedAt: "04-April-2023"},
  {visible: true, title: "Virginia", slug: "virginia", updatedAt: "04-April-2023"},
  {visible: true, title: "Alaska North Pole", slug: "alaska-north-pole", updatedAt: "04-April-2023"},
  {visible: true, title: "North Carolina", slug: "north-carolina", updatedAt: "04-April-2023"},
  {visible: true, title: "Florida", slug: "florida", updatedAt: "04-April-2023"},
  {visible: true, title: "Michigan", slug: "michigan", updatedAt: "04-April-2023"},
  {visible: true, title: "Oregon", slug: "oregon", updatedAt: "04-April-2023"},
  {visible: true, title: "Montana Dinosaurs", slug: "montana-dinosaurs", updatedAt: "04-April-2023"},
  {visible: true, title: "Wyoming Dinosaurs", slug: "wyoming-dinosaurs", updatedAt: "04-April-2023"},
  {visible: true, title: "Georgia", slug: "georgia", updatedAt: "04-April-2023"},
  {visible: true, title: "Vermont", slug: "vermont", updatedAt: "04-April-2023"},
  {visible: true, title: "South Carolina", slug: "south-carolina", updatedAt: "04-April-2023"},
  {visible: true, itle: "Arizona", slug: "arizona", updatedAt: "04-April-2023"},
  {visible: true, title: "Nebraska", slug: "nebraska", updatedAt: "04-April-2023"},
  {visible: true, title: "Montana", slug: "montana", updatedAt: "04-April-2023"},
  {visible: true, title: "Louisiana", slug: "louisiana", updatedAt: "04-April-2023"},
  {visible: true, title: "Mississippi", slug: "mississippi", updatedAt: "04-April-2023"},
  {visible: true, title: "Massachusetts", slug: "massachusetts", updatedAt: "04-April-2023"},
  {visible: true, title: "New Mexico", slug: "new-mexico", updatedAt: "04-April-2023"},
  {visible: true, title: "Delaware", slug: "delaware", updatedAt: "04-April-2023"},
  {visible: true, title: "Kansas", slug: "kansas", updatedAt: "04-April-2023"},
]

const pages = ["quilts", "about", "contact", "colophon"]

export async function GET({
  url
}) {
    const body = sitemap(url, posts, pages);
    const response = new Response(body);
    response.headers.set('Cache-Control', 'max-age=0, s-maxage=3600');
    response.headers.set('Content-Type', 'application/xml');
    return response;
}

const sitemap = (/** @type {{ host: string; }} */ url, /** @type {any[]} */ posts, /** @type {string[]} */ pages) => `<?xml version="1.0" encoding="UTF-8" ?>
<urlset
  xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:news="https://www.google.com/schemas/sitemap-news/0.9"
  xmlns:xhtml="https://www.w3.org/1999/xhtml"
  xmlns:mobile="https://www.google.com/schemas/sitemap-mobile/1.0"
  xmlns:image="https://www.google.com/schemas/sitemap-image/1.1"
  xmlns:video="https://www.google.com/schemas/sitemap-video/1.1"
>
  <url>
    <loc>${url.host}</loc>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>
  ${pages.map((page) => `
  <url>
    <loc>${url.host}/${page}</loc>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>
  `).join('')}
  ${posts.map((post) => !post.visible ? null : `
  <url>
    <loc>${url.host}/quilts/${post.slug}</loc>
    <changefreq>weekly</changefreq>
    <lastmod>${post.updatedAt}</lastmod>
    <priority>0.3</priority>
  </url>
  `
		)
		.join('')}
</urlset>`;