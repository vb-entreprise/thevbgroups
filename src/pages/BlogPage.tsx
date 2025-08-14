/**
 * Blog Page Component
 * 
 * Blog listing page with articles, insights, and resources.
 * Features filtering, search, and newsletter subscription.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  User, 
  ArrowRight, 
  Search,
  Filter,
  BookOpen,
  TrendingUp,
  Code,
  Smartphone,
  Target,
  Zap,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';

const BlogPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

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

  const categories = ['All', 'Development', 'Marketing', 'Growth', 'AI & Automation', 'Case Studies'];

  // Utility function to create URL-friendly slugs
  const createSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .trim();
  };

  const blogPosts = [
    {
      id: 1,
      title: 'Top 10 Website Mistakes That Kill Your Conversions (And How to Fix Them)',
      slug: 'top-10-website-mistakes-that-kill-your-conversions',
      excerpt: 'If your website isn\'t converting, it\'s not working. Simple. At VB Groups, we help brands fix the silent killers that wreck ROI. Here are the top 10 conversion-killing mistakes you might be making – and exactly how to fix them.',
      category: 'Marketing',
      author: 'VB Marketing Team',
      date: '2024-03-20',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      featured: true,
      tags: ['Website Optimization', 'Conversion Rate', 'UX Design', 'Marketing']
    },
    {
      id: 2,
      title: 'Why React + Node.js Is the Best Stack for Modern Business Websites',
      slug: 'why-react-nodejs-is-the-best-stack-for-modern-business-websites',
      excerpt: 'In 2025, speed, scalability, and seamless experience are non-negotiable for any business going online. At VB Groups, we swear by the React + Node.js stack—and here\'s why you should too.',
      category: 'Development',
      author: 'VB Tech Team',
      date: '2024-03-21',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      featured: true,
      tags: ['React', 'Node.js', 'Web Development', 'JavaScript', 'Full Stack']
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesFilter = activeFilter === 'All' || post.category === activeFilter;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            >
              Insights, Playbooks & <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Growth Hacks</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8"
            >
              Coming soon! We're preparing valuable insights on technology, marketing, 
              and business growth strategies to help you stay ahead of the curve.
            </motion.p>
            
            {/* Subscribe Section */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Stay Updated</h3>
              <p className="text-gray-600 mb-4">Follow us on social media to stay updated with our latest articles and insights.</p>
              <div className="flex space-x-4">
                <a href="https://x.com/VbGroups" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/company/vbgroups" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://www.facebook.com/thevbgroups" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700">
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      {blogPosts.length > 0 && (
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-6 items-center justify-between"
          >
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              <div className="flex items-center space-x-2 text-gray-600 mr-4">
                <Filter className="w-5 h-5" />
                <span className="font-medium">Filter:</span>
              </div>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeFilter === category
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {/* Featured Posts */}
      {blogPosts.filter(post => post.featured).length > 0 && (
        <section className="py-20 lg:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-12"
            >
              <motion.h2 
                variants={itemVariants}
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-center"
              >
                Featured Articles
              </motion.h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
            >
              {blogPosts.filter(post => post.featured).map((post) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
      )}

      {/* All Posts Grid */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-center"
            >
              {blogPosts.length === 0 ? 'Articles Coming Soon' : 'Latest Articles'}
            </motion.h2>
            {blogPosts.length > 0 && (
              <motion.p 
                variants={itemVariants}
                className="text-lg text-gray-600 text-center max-w-3xl mx-auto"
              >
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
                {activeFilter !== 'All' && ` in ${activeFilter}`}
                {searchTerm && ` matching "${searchTerm}"`}
              </motion.p>
            )}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${searchTerm}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post) => {
                const CategoryIcon = getCategoryIcon(post.category);
                
                return (
                  <motion.article
                    key={post.id}
                    variants={itemVariants}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg">
                        <CategoryIcon className="w-4 h-4 text-primary-600" />
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                        <span className="bg-primary-50 text-primary-600 px-2 py-1 rounded-md font-medium">
                          {post.category}
                        </span>
                        <span>{post.readTime}</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        
                        <Link 
                          to={`/blog/${post.slug}`}
                          className="flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300"
                        >
                          Read
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Blog Coming Soon</h3>
              <p className="text-gray-500">We're working hard to bring you valuable insights and articles. Stay tuned!</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;