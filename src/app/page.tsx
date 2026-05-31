import { getAllPosts, getAllTags, searchPosts } from "@/lib/posts";
import { SearchBar } from "@/components/SearchBar";
import { PostCard } from "@/components/PostCard";
import { Tag } from "@/components/Tag";

interface HomePageProps {
  searchParams: { q?: string; tag?: string };
}

export default function HomePage({ searchParams }: HomePageProps) {
  const keyword = searchParams.q || "";
  const activeTag = searchParams.tag || "";

  let posts = keyword ? searchPosts(keyword) : getAllPosts();

  if (activeTag) {
    posts = posts.filter((post) =>
      post.tags.some((tag) => tag.toLowerCase() === activeTag.toLowerCase())
    );
  }

  const allTags = getAllTags();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          技术博客
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          分享编程、技术和开发经验
        </p>
        <div className="max-w-xl">
          <SearchBar />
        </div>
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            标签
          </h2>
          {activeTag && (
            <a
              href="/"
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              清除筛选
            </a>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {allTags.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              暂无标签
            </p>
          ) : (
            allTags.map(({ tag, count }) => (
              <Tag
                key={tag}
                tag={tag}
                active={tag.toLowerCase() === activeTag.toLowerCase()}
                count={count}
              />
            ))
          )}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {keyword
              ? `搜索结果: "${keyword}"`
              : activeTag
              ? `#${activeTag} 的文章`
              : "最新文章"}
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-500">
            共 {posts.length} 篇
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-500">
              {keyword ? "没有找到相关文章" : "暂无文章"}
            </p>
            {keyword && (
              <a
                href="/"
                className="inline-block mt-4 text-primary-600 dark:text-primary-400 hover:underline"
              >
                返回首页
              </a>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
