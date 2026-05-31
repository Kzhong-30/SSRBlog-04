import Link from "next/link";
import { getAllTags } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "标签",
  description: "浏览所有文章标签",
};

export default function TagsPage() {
  const tags = getAllTags();

  const maxCount = tags.length > 0 ? Math.max(...tags.map((t) => t.count)) : 1;

  const getSize = (count: number) => {
    const ratio = count / maxCount;
    if (ratio >= 0.8) return "text-2xl";
    if (ratio >= 0.5) return "text-xl";
    if (ratio >= 0.3) return "text-lg";
    return "text-base";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          标签
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          共 {tags.length} 个标签
        </p>
      </header>

      {tags.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-500">暂无标签</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className={`inline-flex items-center px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors ${getSize(
                count
              )}`}
            >
              <span>#{tag}</span>
              <span className="ml-2 text-sm opacity-70">({count})</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
