import Image from "next/image";
import { notFound } from "next/navigation";
import { serialize } from "next-mdx-remote/serialize";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import dynamic from "next/dynamic";
import { getPostBySlug, getRelatedPosts, extractToc, getAllPosts } from "@/lib/posts";
import { TableOfContents } from "@/components/TableOfContents";
import { RelatedPosts } from "@/components/RelatedPosts";
import { Tag } from "@/components/Tag";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";

const PostContent = dynamic(() => import("@/components/PostContent"), {
  ssr: false,
});

interface PostPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteConfig.url}/posts/${post.slug}`,
      images: [
        {
          url: post.cover,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

async function serializePostContent(content: string): Promise<MDXRemoteSerializeResult> {
  return await serialize(content, {
    mdxOptions: {
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "wrap",
            properties: {
              className: ["heading-anchor"],
            },
          },
        ],
      ],
    },
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const mdxSource = await serializePostContent(post.content);
  const toc = extractToc(post.content);
  const relatedPosts = getRelatedPosts(post.slug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <article>
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Tag key={tag} tag={tag} />
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            {post.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
            {post.description}
          </p>
          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-500">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden mb-8">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="lg:flex lg:space-x-8">
          <div className="lg:flex-1">
            <PostContent mdxSource={mdxSource} />
            <RelatedPosts posts={relatedPosts} />
          </div>

          {toc.length > 0 && (
            <aside className="hidden lg:block lg:w-64 lg:flex-shrink-0">
              <TableOfContents items={toc} />
            </aside>
          )}
        </div>
      </article>
    </div>
  );
}
