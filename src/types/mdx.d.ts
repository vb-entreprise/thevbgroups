declare module '*.mdx' {
  import type { ComponentProps, ComponentType } from 'react';

  export const frontmatter: {
    title: string;
    date: string;
    author: string;
    category: string;
    tags: string[];
    excerpt: string;
    featured: boolean;
    focusKeyword: string;
    image: string;
  };

  const MDXComponent: ComponentType<ComponentProps<'div'>>;
  export default MDXComponent;
} 