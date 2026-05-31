import fs from "fs";
import path from "path";
import { serialize } from "next-mdx-remote/serialize";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";

const PostContent = dynamic(() => import("@/components/PostContent"), {
  ssr: false,
});

export const metadata: Metadata = {
  title: "关于",
  description: "关于这个技术博客",
};

function getAboutContent() {
  const aboutPath = path.join(process.cwd(), "content", "about.mdx");
  if (fs.existsSync(aboutPath)) {
    return fs.readFileSync(aboutPath, "utf8");
  }
  return `# 关于我们

欢迎来到 TechBlog！

这是一个现代化的技术博客，使用 **Next.js 14**、**TypeScript** 和 **Tailwind CSS** 构建。

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-mdx-remote (用于渲染 MDX)
- Prism.js (代码语法高亮)
- next-themes (暗色/亮色模式)
- gray-matter (解析 frontmatter)

## 功能特点

- ✅ SEO 友好
- ✅ 首屏加载快
- ✅ 支持暗色/亮色模式
- ✅ 文章搜索和标签筛选
- ✅ 代码语法高亮和一键复制
- ✅ 自动生成目录
- ✅ RSS 订阅
- ✅ 响应式设计

## 联系我们

如果你有任何问题或建议，欢迎与我们联系！
`;
}

async function serializeAboutContent(content: string): Promise<MDXRemoteSerializeResult> {
  return await serialize(content);
}

export default async function AboutPage() {
  const content = getAboutContent();
  const mdxSource = await serializeAboutContent(content);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PostContent mdxSource={mdxSource} />
    </div>
  );
}
