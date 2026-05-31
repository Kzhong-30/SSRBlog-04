import { getAllPosts, getAllTags } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

interface SitemapEntry {
  url: string;
  changefreq: string;
  priority: number;
  lastmod?: string;
}

export async function GET() {
  const posts = getAllPosts();
  const tags = getAllTags();

  const baseUrl = siteConfig.url;

  const staticPages: SitemapEntry[] = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/tags", changefreq: "weekly", priority: 0.8 },
    { url: "/about", changefreq: "monthly", priority: 0.6 },
  ];

  const postPages: SitemapEntry[] = posts.map((post) => ({
    url: `/posts/${post.slug}`,
    changefreq: "weekly",
    priority: 0.8,
    lastmod: post.date,
  }));

  const tagPages: SitemapEntry[] = tags.map(({ tag }) => ({
    url: `/tags/${encodeURIComponent(tag)}`,
    changefreq: "weekly",
    priority: 0.6,
  }));

  const allPages = [...staticPages, ...postPages, ...tagPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    ${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
