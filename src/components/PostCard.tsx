import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/types";
import { Tag } from "./Tag";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700">
      <Link href={`/posts/${post.slug}`}>
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.slice(0, 2).map((tag) => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
        <Link href={`/posts/${post.slug}`}>
          <h2 className="text-xl font-bold mb-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
            {post.title}
          </h2>
        </Link>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {post.description}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500">
          <span>{post.date}</span>
          <span>{post.readingTime}</span>
        </div>
      </div>
    </article>
  );
}
