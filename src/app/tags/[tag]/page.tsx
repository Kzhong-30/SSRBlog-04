import Link from "next/link";
import { getPostsByTag } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import type { Metadata } from "next";

interface TagPageProps {
  params: { tag: string };
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const tag = decodeURIComponent(params.tag);
  return {
    title: `#${tag}`,
    description: `所有标记为 ${tag} 的文章`,
  };
}

export default function TagPage({ params }: TagPageProps) {
  const tag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(tag);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <Link
          href="/tags"
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline mb-4 inline-block"
        >
          ← 返回标签列表
        </Link>
        <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          #{tag}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          共 {posts.length} 篇文章
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-500">暂无文章</p>
          <Link
            href="/"
            className="inline-block mt-4 text-primary-600 dark:text-primary-400 hover:underline"
          >
            返回首页
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
