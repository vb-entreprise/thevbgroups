/**
 * Portfolio Page Component
 * 
 * Showcases company projects and case studies with filtering
 * capabilities, detailed project information, and results metrics.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';
import InteractiveTicker from '../components/InteractiveTicker';
import { 
  ExternalLink, 
  Github, 
  TrendingUp, 
  Users, 
  Clock,
  Filter,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';

const PortfolioPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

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

  const filters = ['All', 'Web Development', 'Mobile Apps', 'E-commerce', 'Marketing', 'Automation'];

  // Utility function to create URL-friendly slugs
  const createSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .trim();
  };

  const projects = [
    {
      id: 1,
      title: 'Bottle Basket – UK Alcohol Gift & Delivery Platform',
      slug: 'bottle-basket-uk-alcohol-gift-delivery-platform',
      client: 'Bottle Basket',
      category: 'E-commerce',
      clientType: 'Alcohol Delivery',
      description: 'Custom WordPress e-commerce platform for alcohol gift delivery with enhanced UI, gamification features, and automated customer support.',
      image: '/images/projects/bottle-basket/Hero .png',
      tech: ['WordPress', 'Custom Theme', 'WooCommerce', 'JavaScript', 'PHP'],
      results: [
        { metric: '+40%', label: 'Conversion Rate' },
        { metric: '70%', label: 'Mobile Traffic' },
        { metric: '<1.8s', label: 'Page Load Speed' }
      ],
      duration: '4 months',
      featured: true
    },
    {
      id: 2,
      title: 'SipUp – Food & Drink Discovery App for the UK',
      slug: 'sipup-food-drink-discovery-app-uk',
      client: 'SipUp',
      category: 'Mobile Apps',
      clientType: 'Food Tech',
      description: 'Native mobile app for food and bar discovery with geo-location, real-time listings, and admin dashboard for venue management.',
      image: '/images/projects/sipup/homepage.jpeg',
      tech: ['Kotlin', 'Swift', 'Laravel', 'Firebase', 'MySQL'],
      results: [
        { metric: '20K+', label: 'Downloads' },
        { metric: '4.6★', label: 'App Rating' },
        { metric: '41%', label: '30-Day Retention' }
      ],
      duration: '6 months',
      featured: true
    },
    {
      id: 3,
      title: 'RRSA India – Shelter Management System',
      slug: 'rrsa-india-shelter-management-system',
      client: 'RRSA India',
      category: 'Web Development',
      clientType: 'NGO',
      description: 'Full-stack web application for animal shelter management with real-time tracking, medical records, and volunteer coordination.',
      image: '/images/projects/rrsa-india/dashboard.jpg',
      tech: ['React.js', 'Node.js', 'Firebase', 'Express', 'TailwindCSS'],
      results: [
        { metric: '<2s', label: 'Record Access' },
        { metric: '0', label: 'Missed Vaccinations' },
        { metric: '<0.01%', label: 'Data Loss' }
      ],
      duration: '3 months',
      featured: false
    },
    {
      id: 4,
      title: 'SPEC – Campus Website Revamp for Modern Education',
      slug: 'spec-campus-website-revamp-modern-education',
      client: 'SPEC',
      category: 'Web Development',
      clientType: 'Education',
      description: 'Modern, mobile-first educational website with dynamic program listings, event management, and optimized performance for rural access.',
      image: '/images/projects/spec/homepage.jpg',
      tech: ['React.js', 'TailwindCSS', 'GitHub CI/CD', 'Netlify', 'SEO'],
      results: [
        { metric: '1.9s', label: 'Page Speed' },
        { metric: '38%', label: 'Bounce Rate' },
        { metric: '100+', label: 'Indexed Pages' }
      ],
      duration: '5 weeks',
      featured: false
    },
    {
      id: 5,
      title: 'CMS Organic – D2C Organic Products Website',
      slug: 'cms-organic-d2c-organic-products-website',
      client: 'CMS Organic',
      category: 'E-commerce',
      clientType: 'D2C Organic',
      description: 'WooCommerce-powered WordPress site for organic products with sustainability-focused design, pan-India shipping, and SEO optimization.',
      image: '/images/projects/cms organics/homepage.png',
      tech: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Razorpay', 'SEO'],
      results: [
        { metric: '+220%', label: 'Page Views' },
        { metric: '70+', label: 'Top 20 Keywords' },
        { metric: '-42%', label: 'Bounce Rate' }
      ],
      duration: '4 weeks',
      featured: false
    },
    {
      id: 6,
      title: 'Aidvita – Instagram Growth for Modern Healthcare Brand',
      slug: 'aidvita-instagram-growth-modern-healthcare-brand',
      client: 'Aidvita',
      category: 'Marketing',
      clientType: 'Healthcare',
      description: 'Comprehensive Instagram growth strategy for nutraceuticals brand with educational content, engagement optimization, and brand building.',
      image: '/images/projects/aidvita/profile.jpg',
      tech: ['Instagram Marketing', 'Canva Pro', 'Meta Business Suite', 'Content Strategy', 'Analytics'],
      results: [
        { metric: '2,100+', label: 'Organic Followers' },
        { metric: '4.7%', label: 'Engagement Rate' },
        { metric: '6K', label: 'Peak Reel Views' }
      ],
      duration: 'Ongoing since Q1 2024',
      featured: false
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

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
              Our <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Portfolio</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8"
            >
              Explore our successful projects and see how we've helped businesses 
              achieve remarkable growth through innovative digital solutions.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  <AnimatedCounter end={500} suffix="+" duration={2} />
                </div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  <AnimatedCounter end={200} suffix="+" duration={2} />
                </div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  <AnimatedCounter end={98} suffix="%" duration={2} />
                </div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="flex items-center space-x-2 text-gray-600 mr-4">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter by:</span>
            </div>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                    project.featured ? 'ring-2 ring-primary-200' : ''
                  }`}
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {project.featured && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                        <Star className="w-3 h-3" />
                        <span>Featured</span>
                      </div>
                    )}
                    
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                        {project.clientType}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {project.duration}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                    
                    {/* Results */}
                    <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                      {project.results.map((result, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-lg font-bold text-primary-600">{result.metric}</div>
                          <div className="text-xs text-gray-600">{result.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <Link 
                        to={`/portfolio/${project.slug}`}
                        className="flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                      
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-500 hover:text-primary-600 transition-colors duration-300">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-500 hover:text-primary-600 transition-colors duration-300">
                          <Github className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
              </section>

      {/* Interactive Ticker */}
      <section className="py-8 bg-gradient-to-r from-primary-50 to-accent-50">
        <InteractiveTicker variant="technologies" speed="slow" direction="left" />
      </section>

      {/* Success Stories Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Success Stories
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Real results from real clients. See how our solutions have transformed 
              businesses across different industries.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {[
              {
                title: 'E-commerce Growth',
                client: 'RetailTech Solutions',
                challenge: 'Low online sales and poor user experience',
                solution: 'Complete platform redesign with mobile optimization',
                results: ['300% increase in sales', '50% improvement in conversion rate', '99.9% uptime achievement']
              },
              {
                title: 'Healthcare Efficiency',
                client: 'MedCare Clinics',
                challenge: 'Manual patient management and scheduling issues',
                solution: 'Custom management system with automation',
                results: ['200% efficiency improvement', '95% user satisfaction', '10K+ patients managed']
              }
            ].map((story, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-r from-primary-50 to-accent-50 p-8 rounded-2xl"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{story.title}</h3>
                <p className="text-primary-600 font-medium mb-6">{story.client}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                    <p className="text-gray-600">{story.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                    <p className="text-gray-600">{story.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Results:</h4>
                    <ul className="space-y-2">
                      {story.results.map((result, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <CheckCircle className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;