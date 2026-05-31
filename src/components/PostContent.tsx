"use client";

import * as React from "react";
import { MDXRemote } from "next-mdx-remote";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import { CodeBlock } from "./CodeBlock";

interface PostContentProps {
  mdxSource: MDXRemoteSerializeResult;
}

const components = {
  pre: (props: React.HTMLProps<HTMLPreElement>) => {
    const { children, className } = props;
    const codeElement = React.Children.toArray(children)[0] as React.ReactElement;
    if (codeElement && codeElement.type === "code") {
      const codeProps = codeElement.props as {
        children: string;
        className?: string;
      };
      const codeContent = codeProps.children || "";
      return <CodeBlock className={className}>{codeContent}</CodeBlock>;
    }
    return <pre className={className}>{children}</pre>;
  },
};

function PostContent({ mdxSource }: PostContentProps) {
  return (
    <div className="prose-custom max-w-none">
      <MDXRemote {...mdxSource} components={components} />
    </div>
  );
}

export default PostContent;
