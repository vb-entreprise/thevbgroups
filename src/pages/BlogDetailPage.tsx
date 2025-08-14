import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  Bookmark,
  MessageCircle,
  ThumbsUp,
  Twitter,
  Facebook,
  Linkedin,
  Copy,
  Check,
  Tag,
  TrendingUp,
  Code,
  Target,
  Zap,
  BookOpen,
  ArrowRight,
  User
} from 'lucide-react';
import BlogPost from '../components/BlogPost';

// Utility function to create URL-friendly slugs
const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
};

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        setError(null);
        const postModule = await import(`../content/blog/${slug}.mdx`);
        setPost({
          content: postModule.default,
          frontmatter: postModule.frontmatter
        });
      } catch (err) {
        console.error('Error loading blog post:', err);
        setError('Blog post not found');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPost();
    }
  }, [slug]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = (platform: string) => {
    if (!post?.frontmatter?.title) return;
    
    const url = window.location.href;
    const title = post.frontmatter.title;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
        break;
    }
    setShowShareMenu(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Development':
        return Code;
      case 'Marketing':
        return Target;
      case 'Growth':
        return TrendingUp;
      case 'AI & Automation':
        return Zap;
      case 'Case Studies':
        return BookOpen;
      default:
        return BookOpen;
    }
  };

  const CategoryIcon = getCategoryIcon(post?.frontmatter.category || '');

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (error || !post?.frontmatter) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <Link 
            to="/blog" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Share Menu */}
      <div className="fixed top-24 right-4 z-50">
        <div className="relative">
          <button
            onClick={() => setShowShareMenu(!showShareMenu)}
            className="bg-white p-2 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Share2 className="w-6 h-6 text-gray-600" />
          </button>

          {showShareMenu && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl py-2 w-48">
              <button
                onClick={() => handleShare('twitter')}
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                <Twitter className="w-5 h-5 mr-3" />
                Share on Twitter
              </button>
              <button
                onClick={() => handleShare('facebook')}
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                <Facebook className="w-5 h-5 mr-3" />
                Share on Facebook
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                <Linkedin className="w-5 h-5 mr-3" />
                Share on LinkedIn
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                {copiedLink ? <Check className="w-5 h-5 mr-3 text-green-500" /> : <Copy className="w-5 h-5 mr-3" />}
                {copiedLink ? 'Link Copied!' : 'Copy Link'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Blog Post Content */}
      <BlogPost content={post.content} frontmatter={post.frontmatter} />
    </div>
  );
};

export default BlogDetailPage;
