import Link from "next/link";

interface TagProps {
  tag: string;
  active?: boolean;
  count?: number;
}

export function Tag({ tag, active = false, count }: TagProps) {
  return (
    <Link
      href={`/tags/${encodeURIComponent(tag)}`}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-primary-500 text-white hover:bg-primary-600"
          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
      }`}
    >
      #{tag}
      {count !== undefined && (
        <span className="ml-1 text-xs opacity-70">({count})</span>
      )}
    </Link>
  );
}
