/**
 * 404 Not Found Page Component
 * 
 * Custom error page displayed when users navigate to non-existent routes.
 * Features modern design, animations, and helpful navigation options.
 * 
 * @author VB Groups
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  ArrowLeft, 
  Search, 
  Mail, 
  Phone,
  Zap,
  AlertTriangle
} from 'lucide-react';
import InteractiveBackground from '../components/InteractiveBackground';

const NotFoundPage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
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

  const popularPages = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About Us', icon: Zap },
    { path: '/services', label: 'Services', icon: Search },
    { path: '/portfolio', label: 'Portfolio', icon: AlertTriangle },
    { path: '/contact', label: 'Contact', icon: Mail },
    { path: '/careers', label: 'Careers', icon: Phone },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Interactive Background */}
      <InteractiveBackground variant="geometric" />
      
      {/* Animated Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-10 blur-xl"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-10 blur-xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* 404 Number */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <h1 className="text-8xl sm:text-9xl lg:text-[12rem] font-bold text-white/20 leading-none">
              404
            </h1>
          </motion.div>

          {/* Error Message */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have vanished into the digital void. 
              Don't worry, even the best developers encounter broken links sometimes!
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/"
                className="group relative bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Home className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Go Home</span>
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={() => window.history.back()}
                className="group relative border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-white/60 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Go Back</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Popular Pages */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <h3 className="text-xl font-semibold text-white/90 mb-6">
              Or explore these popular pages:
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
              {popularPages.map((page, index) => (
                <motion.div
                  key={page.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Link
                    to={page.path}
                    className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 hover:bg-white/20 transition-all duration-300 block text-center"
                  >
                    <div className="flex items-center justify-center mb-2">
                      <div className="p-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        <page.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <span className="text-sm text-white/80 group-hover:text-white transition-colors duration-300">
                      {page.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-md mx-auto"
          >
            <h4 className="text-lg font-semibold text-white mb-4">
              Need Help?
            </h4>
            <p className="text-white/80 text-sm mb-4">
              If you believe this is an error or need assistance, feel free to contact us.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/contact"
                className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">Contact Us</span>
              </Link>
              <a
                href="tel:+918062181876"
                className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">Call Support</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage; 