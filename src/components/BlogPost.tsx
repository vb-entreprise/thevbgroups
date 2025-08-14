import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, ArrowRight } from 'lucide-react';

interface BlogPostProps {
  content: React.ComponentType;
  frontmatter: {
    title: string;
    date: string;
    author: string;
    category: string;
    tags: string[];
    excerpt: string;
    image: string;
  };
}

const components = {
  h1: (props: any) => <h1 className="text-4xl font-bold text-gray-900 mb-6" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6" {...props} />,
  h3: (props: any) => <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4" {...props} />,
  p: (props: any) => <p className="text-gray-600 leading-relaxed mb-6" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside text-gray-600 mb-6 ml-4" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-gray-600 mb-6 ml-4" {...props} />,
  li: (props: any) => <li className="mb-2" {...props} />,
  a: (props: any) => (
    <a 
      className="text-primary-600 hover:text-primary-700 transition-colors duration-300" 
      {...props}
    />
  ),
  blockquote: (props: any) => (
    <blockquote 
      className="border-l-4 border-primary-500 pl-4 italic text-gray-700 my-6" 
      {...props}
    />
  ),
  CallToAction: ({ children }: { children: React.ReactNode }) => (
    <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-8 rounded-2xl my-12">
      <div className="text-xl font-semibold text-gray-900 mb-4">
        {children}
      </div>
      <Link 
        to="/contact"
        className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-300"
      >
        Book Your Free Audit
        <ArrowRight className="w-4 h-4 ml-2" />
      </Link>
    </div>
  )
};

const BlogPost: React.FC<BlogPostProps> = ({ content: Content, frontmatter }) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <Link 
        to="/blog"
        className="inline-flex items-center text-gray-600 hover:text-primary-600 mb-8 transition-colors duration-300"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Blog
      </Link>

      {/* Hero Image */}
      <div className="relative h-[400px] rounded-2xl overflow-hidden mb-8">
        <img
          src={frontmatter.image}
          alt={frontmatter.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-6 left-6">
          <span className="bg-white/90 backdrop-blur-sm text-primary-600 px-4 py-2 rounded-full text-sm font-medium">
            {frontmatter.category}
          </span>
        </div>
      </div>

      {/* Title and Meta */}
      <div className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          {frontmatter.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-6 text-gray-500">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <span>{frontmatter.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{new Date(frontmatter.date).toLocaleDateString()}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {frontmatter.tags.map((tag, idx) => (
              <span 
                key={idx}
                className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        <MDXProvider components={components}>
          <Content />
        </MDXProvider>
      </div>
    </article>
  );
};

export default BlogPost; 