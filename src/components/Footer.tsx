/**
 * Footer Component - Site Footer
 * 
 * Comprehensive footer with company information, navigation links,
 * social media icons, and contact details. Responsive design with
 * multi-column layout on desktop.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Github,
  ArrowUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Footer: React.FC = () => {
  // Scroll to top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-vb-charcoal text-vb-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center group">
              <Logo 
                variant="dark" 
                size="lg"
              />
            </Link>
            
            <p className="text-vb-light text-sm leading-relaxed">
              Your Full-Stack Growth Partner. We help startups and businesses grow with 
              powerful IT solutions and performance-driven marketing strategies.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/thevbgroups', label: 'Facebook' },
                { icon: Twitter, href: 'https://x.com/VbGroups', label: 'Twitter' },
                { icon: Instagram, href: 'http://instagram.com/vbgroups', label: 'Instagram' },
                { icon: Linkedin, href: 'https://www.linkedin.com/company/vbgroups', label: 'LinkedIn' },
                { icon: Github, href: '#', label: 'GitHub' },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-vb-light hover:text-vb-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-vb-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Us' },
                { path: '/services', label: 'Services' },
                { path: '/portfolio', label: 'Portfolio' },
                { path: '/careers', label: 'Careers' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-vb-light hover:text-vb-primary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-vb-white">Services</h3>
            <ul className="space-y-3">
              {[
                'Web Development',
                'App Development',
                'Digital Marketing',
                'CRM/ERP Solutions',
                'AI Integration',
                'Automation',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-vb-light hover:text-vb-primary transition-colors duration-300 text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold text-vb-white mb-4">Stay Connected</h3>
            <p className="text-vb-light mb-4">Follow us on social media for updates and insights.</p>
            <div className="flex space-x-4">
              <a href="https://x.com/VbGroups" target="_blank" rel="noopener noreferrer" className="text-vb-light hover:text-vb-primary transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/company/vbgroups" target="_blank" rel="noopener noreferrer" className="text-vb-light hover:text-vb-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://www.facebook.com/thevbgroups" target="_blank" rel="noopener noreferrer" className="text-vb-light hover:text-vb-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="http://instagram.com/vbgroups" target="_blank" rel="noopener noreferrer" className="text-vb-light hover:text-vb-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-vb-charcoal bg-vb-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-vb-light text-sm">
              © 2024 VB Groups. All rights reserved. | Developed by VB Entreprise
            </p>
            
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-vb-light hover:text-vb-primary text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-vb-light hover:text-vb-primary text-sm transition-colors duration-300">
                Terms of Service
              </Link>
              
              {/* Scroll to Top Button */}
              <motion.button
                onClick={scrollToTop}
                className="bg-vb-gray hover:bg-vb-primary text-vb-white p-2 rounded-full transition-all duration-300 hover:shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;