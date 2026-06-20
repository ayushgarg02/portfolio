import { getAllPosts } from "../../lib/posts";

export async function GET() {
  const posts = await getAllPosts();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://example.com";

  const staticUrls = ["/", "/blog", "/projects", "/contact"];

  const urls = [
    ...staticUrls.map((u) => `${baseUrl}${u}`),
    ...posts.map((p) => `${baseUrl}/blog/${p.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls
      .map(
        (url) => `
      <url>
        <loc>${url}</loc>
      </url>`
      )
      .join("")}
  </urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
