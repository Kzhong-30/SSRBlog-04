import { NextResponse } from "next/server";
import RSS from "rss";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export async function GET() {
  const feed = new RSS({
    title: siteConfig.name,
    description: siteConfig.description,
    feed_url: `${siteConfig.url}/rss.xml`,
    site_url: siteConfig.url,
    language: "zh-CN",
    pubDate: new Date(),
    ttl: 60,
  });

  const posts = getAllPosts();

  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/posts/${post.slug}`,
      guid: `${siteConfig.url}/posts/${post.slug}`,
      categories: post.tags,
      date: post.date,
    });
  });

  const xml = feed.xml({ indent: true });

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
