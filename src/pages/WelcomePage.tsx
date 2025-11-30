/**
 * Welcome Page Component
 * 
 * Introduction to VB Groups with comprehensive client inquiry form
 * for lead generation and client onboarding process.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  ArrowRight,
  Phone,
  Mail,
  Globe,
  DollarSign,
  MessageSquare,
  Building,
  User,
  Search,
  CheckCircle,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Settings
} from 'lucide-react';
import { API_BASE_URL } from '../config';

interface FormData {
  name: string;
  company: string;
  website: string;
  service: string;
  message: string;
  phone: string;
  budget: string;
  howFoundUs: string;
  referenceName: string;
}

const WelcomePage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    website: '',
    service: '',
    message: '',
    phone: '',
    budget: '',
    howFoundUs: '',
    referenceName: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'Web Development',
    'Mobile App Development',
    'E-commerce Solutions',
    'WordPress Development',
    'Digital Marketing',
    'Social Media Management',
    'SEO Optimization',
    'UI/UX Design',
    'Custom Software Development',
    'Maintenance & Support',
    'Other'
  ];

  const budgetRanges = [
    'Under ₹1 Lakh',
    '₹1-5 Lakhs',
    '₹5-10 Lakhs',
    '₹10-25 Lakhs',
    '₹25-50 Lakhs',
    '₹50 Lakhs+',
    'Let\'s Discuss'
  ];

  const howFoundUsOptions = [
    'Google Search',
    'Social Media',
    'Reference',
    'LinkedIn',
    'Facebook Ads',
    'Google Ads',
    'Website',
    'Word of Mouth',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Welcome form submitted:', formData);
    
    try {
      const response = await fetch(`${API_BASE_URL}/welcome-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: `HTTP error! status: ${response.status}` }));
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const result = await response.json();
      console.log('Email service response:', result);

      if (result.success) {
        setIsSubmitted(true);
      } else {
        console.error('Failed to send welcome email:', result.error);
        // Still show success to user, but log the error
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Error submitting welcome form:', error);
      // Still show success to user, but log the error
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl shadow-xl"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            We've received your inquiry and will get back to you within 24 hours.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Submit Another Inquiry
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Welcome to <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">VB Groups</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8">
              Your trusted partner for innovative digital solutions. We transform ideas into 
              powerful digital experiences that drive growth and success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About VB Groups */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose VB Groups?
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                VB Groups is a digital agency specializing in web development, 
                mobile applications, e-commerce solutions, and digital marketing. With a 
                proven track record of delivering exceptional results, we help businesses 
                of all sizes achieve their digital goals.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-primary-500" />
                  <div>
                    <div className="font-semibold text-gray-900">Trusted Clients</div>
                    <div className="text-sm text-gray-600">Satisfied Worldwide</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-primary-500" />
                  <div>
                    <div className="font-semibold text-gray-900">Quality Solutions</div>
                    <div className="text-sm text-gray-600">Delivered with Excellence</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-primary-500" />
                  <div>
                    <div className="font-semibold text-gray-900">Client Focused</div>
                    <div className="text-sm text-gray-600">Building Lasting Partnerships</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-primary-500" />
                  <div>
                    <div className="font-semibold text-gray-900">Reliable Support</div>
                    <div className="text-sm text-gray-600">During Business Hours</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Expertise</h3>
              <div className="space-y-3">
                {[
                  'Custom Web Development',
                  'Mobile App Development (iOS & Android)',
                  'E-commerce Solutions (WooCommerce, Shopify)',
                  'WordPress Development & Customization',
                  'Digital Marketing & Social Media',
                  'SEO & Content Marketing',
                  'UI/UX Design',
                  'Cloud Solutions & DevOps'
                ].map((service, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Let's Start Your Project
            </h2>
            <p className="text-lg text-gray-600">
              Tell us about your requirements and we'll get back to you with a customized solution.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Client Name */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4" />
                  <span>Client Name *</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              {/* Company Name */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Building className="w-4 h-4" />
                  <span>Company Name</span>
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Your company name"
                />
              </div>

              {/* Contact Number */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4" />
                  <span>Contact Number</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="+918347975060"
                />
              </div>

              {/* Website */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Globe className="w-4 h-4" />
                  <span>Your Website</span>
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="https://yourwebsite.com"
                />
              </div>

              {/* Service Interest */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Settings className="w-4 h-4" />
                  <span>Service Interest *</span>
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Cloud Solutions">Cloud Solutions</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Budget Range */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Budget Range</span>
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select budget range</option>
                  <option value="Less than $5,000">Less than $5,000</option>
                  <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                  <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                  <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                  <option value="$50,000+">$50,000+</option>
                </select>
              </div>

              {/* How Found Us */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Search className="w-4 h-4" />
                  <span>How did you find us?</span>
                </label>
                <select
                  name="howFoundUs"
                  value={formData.howFoundUs}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select an option</option>
                  <option value="Google Search">Google Search</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Referral">Referral</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Reference Name */}
              {formData.howFoundUs === 'Referral' && (
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4" />
                    <span>Reference Name</span>
                  </label>
                  <input
                    type="text"
                    name="referenceName"
                    value={formData.referenceName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Who referred you to us?"
                  />
                </div>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <MessageSquare className="w-4 h-4" />
                <span>Message *</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Tell us about your project or requirements..."
              />
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-600 to-accent-500 text-white py-4 px-6 rounded-lg font-semibold hover:from-primary-700 hover:to-accent-600 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-500 text-center mt-4">
              We'll review your requirements and get back to you within 24 hours with a customized proposal.
            </p>
          </form>
        </div>
      </section>

      {/* Social Media Follow Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stay Connected With Us
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Follow us on social media for the latest updates, tech insights, and behind-the-scenes content from VB Groups.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="https://www.facebook.com/thevbgroups"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Facebook className="w-5 h-5" />
                <span className="font-medium">Facebook</span>
              </a>
              
              <a
                href="http://instagram.com/vbgroups"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Instagram className="w-5 h-5" />
                <span className="font-medium">Instagram</span>
              </a>
              
              <a
                href="https://www.linkedin.com/company/vbgroups"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Linkedin className="w-5 h-5" />
                <span className="font-medium">LinkedIn</span>
              </a>
              
              <a
                href="https://x.com/VbGroups"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Twitter className="w-5 h-5" />
                <span className="font-medium">Twitter</span>
              </a>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What You'll Get by Following Us:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Latest Tech Trends</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Project Showcases</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Industry Insights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Company Updates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Development Tips</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Behind the Scenes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Client Success Stories</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Special Offers</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WelcomePage; 