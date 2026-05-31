export interface PostFrontmatter {
  title: string;
  date: string;
  description: string;
  cover: string;
  tags: string[];
  readingTime: string;
}

export interface Post extends PostFrontmatter {
  slug: string;
  content: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}
