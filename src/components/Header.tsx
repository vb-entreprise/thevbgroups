/**
 * Header Component - Navigation Bar
 * 
 * Responsive navigation header with sticky positioning, mobile menu,
 * and smooth animations. Includes company logo and navigation links.
 * 
 * @author VB Entreprise
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Logo from './Logo';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  // Check if we're on the home page
  const isHomePage = location.pathname === '/';

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/blog', label: 'Blog' },
    { path: '/careers', label: 'Careers' },
    { path: '/partners', label: 'Partners' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-vb-white/95 backdrop-blur-md shadow-lg border-b border-vb-light' 
          : isHomePage 
          ? 'bg-vb-black/20 backdrop-blur-sm'
          : 'bg-vb-white/95 backdrop-blur-md shadow-lg border-b border-vb-light'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <Logo 
              variant={isScrolled ? "light" : isHomePage ? "dark" : "light"} 
              size="lg" 
              className="lg:h-14"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 hover:text-vb-primary ${
                  location.pathname === link.path
                    ? 'text-vb-primary'
                    : isScrolled
                    ? 'text-vb-slate'
                    : isHomePage
                    ? 'text-vb-white'
                    : 'text-vb-slate'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-vb-primary"
                    layoutId="activeTab"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                isScrolled 
                  ? 'bg-gradient-to-r from-vb-primary to-vb-sky text-vb-white hover:from-vb-primary hover:to-vb-primary'
                  : isHomePage
                  ? 'bg-vb-white/20 backdrop-blur-sm text-vb-white border border-vb-white/30 hover:bg-vb-white/30'
                  : 'bg-gradient-to-r from-vb-primary to-vb-sky text-vb-white hover:from-vb-primary hover:to-vb-primary'
              }`}
            >
              Get Free Audit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors duration-300 hover:text-vb-primary ${
              isScrolled ? 'text-vb-slate' : isHomePage ? 'text-vb-white' : 'text-vb-slate'
            }`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 right-0 bg-vb-white border-b border-vb-light shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'text-vb-primary bg-vb-light/50'
                        : 'text-vb-slate hover:text-vb-primary hover:bg-vb-light/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-vb-light">
                  <Link
                    to="/contact"
                    className="block text-center bg-gradient-to-r from-vb-primary to-vb-sky text-vb-white px-6 py-3 rounded-full font-medium hover:from-vb-primary hover:to-vb-primary transition-all duration-300"
                  >
                    Get Free Audit
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;