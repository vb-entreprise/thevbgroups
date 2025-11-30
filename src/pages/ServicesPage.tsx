/**
 * Services Page Component
 * 
 * Comprehensive services showcase with detailed service categories,
 * features, and pricing information. Includes interactive elements
 * and call-to-action sections.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  Smartphone, 
  TrendingUp, 
  Zap, 
  Settings,
  PenTool,
  CheckCircle,
  ArrowRight,
  Globe,
  Database,
  MessageSquare,
  BarChart3,
  Search,
  Megaphone
} from 'lucide-react';

const ServicesPage: React.FC = () => {
  const [activeService, setActiveService] = useState(0);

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

  const services = [
    {
      id: 0,
      icon: Code,
      title: 'Web & App Development',
      subtitle: 'Custom Digital Solutions',
      description: 'Build powerful, scalable web applications and mobile apps using cutting-edge technologies.',
      features: [
        'React / Next.js Applications',
        'Mobile App Development',
        'E-commerce Solutions',
        'Progressive Web Apps',
        'API Development & Integration',
        'Database Design & Optimization'
      ],
      technologies: ['React', 'Next.js', 'React Native', 'Node.js', 'MongoDB', 'PostgreSQL'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 1,
      icon: Settings,
      title: 'CRM / ERP Solutions',
      subtitle: 'Business Process Management',
      description: 'Streamline your business operations with custom CRM and ERP systems.',
      features: [
        'Perfex CRM Setup',
        'Worksuite Implementation',
        'Custom Business Solutions',
        'Data Migration & Integration',
        'Workflow Automation',
        'Performance Analytics'
      ],
      technologies: ['Perfex', 'Worksuite', 'Salesforce', 'HubSpot', 'Custom Solutions'],
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 2,
      icon: TrendingUp,
      title: 'Marketing & Branding',
      subtitle: 'Growth-Driven Strategies',
      description: 'Data-driven marketing strategies that deliver measurable results and brand growth.',
      features: [
        'Search Engine Optimization',
        'Pay-Per-Click Advertising',
        'Social Media Marketing',
        'Content Marketing Strategy',
        'Brand Identity Design',
        'Conversion Optimization'
      ],
      technologies: ['Google Ads', 'Facebook Ads', 'SEO Tools', 'Analytics', 'Design Software'],
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 3,
      icon: Zap,
      title: 'Automation & AI',
      subtitle: 'Intelligent Business Solutions',
      description: 'Leverage AI and automation to optimize processes and enhance productivity.',
      features: [
        'WhatsApp Business Automation',
        'Zapier Workflow Integration',
        'AI Chatbot Development',
        'Process Automation',
        'Data Analysis & Insights',
        'Custom AI Solutions'
      ],
      technologies: ['OpenAI', 'Zapier', 'WhatsApp API', 'Python', 'Machine Learning'],
      color: 'from-orange-500 to-red-600'
    }
  ];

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
              Our <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Services</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8"
            >
              Comprehensive digital solutions designed to accelerate your business growth 
              and drive measurable results.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                to="/contact"
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-full font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Custom Quote
              </Link>
              <Link
                to="/portfolio"
                className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-all duration-300"
              >
                View Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Services Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Service Tabs */}
            <motion.div variants={itemVariants} className="space-y-4">
              {services.map((service, index) => (
                <motion.button
                  key={service.id}
                  onClick={() => setActiveService(index)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                    activeService === index
                      ? 'bg-gradient-to-r from-primary-50 to-accent-50 border-2 border-primary-200 shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${service.color}`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-semibold ${
                        activeService === index ? 'text-primary-600' : 'text-gray-900'
                      }`}>
                        {service.title}
                      </h3>
                      <p className="text-sm text-gray-600">{service.subtitle}</p>
                    </div>
                    <ArrowRight className={`w-5 h-5 ml-auto transition-transform duration-300 ${
                      activeService === index ? 'text-primary-600 rotate-90' : 'text-gray-400'
                    }`} />
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {/* Service Details */}
            <motion.div variants={itemVariants}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  {(() => {
                    const ServiceIcon = services[activeService].icon;
                    const currentService = services[activeService];
                    return (
                      <>
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${currentService.color} inline-block mb-6`}>
                          <ServiceIcon className="w-8 h-8 text-white" />
                        </div>
                        
                        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                          {currentService.title}
                        </h2>
                        
                        <p className="text-gray-600 mb-8 leading-relaxed">
                          {currentService.description}
                        </p>
                        
                        <div className="mb-8">
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {currentService.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center space-x-3">
                                <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                                <span className="text-gray-700 text-sm">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mb-8">
                          <h3 className="text-lg font-semibold text-gray-900 mb-4">Technologies:</h3>
                          <div className="flex flex-wrap gap-2">
                            {currentService.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <Link
                          to="/contact"
                          className="inline-flex items-center bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-3 rounded-full font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                          Get Started
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Categories Grid */}
      <section className="py-20 lg:py-24 bg-gray-50">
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
              Specialized Solutions
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Our specialized services are designed to address specific business needs 
              and industry requirements.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Globe,
                title: 'E-commerce Development',
                description: 'Complete online store solutions with payment integration and inventory management.',
                features: ['Shopify/WooCommerce', 'Payment Gateway', 'Inventory System']
              },
              {
                icon: Database,
                title: 'Database Solutions',
                description: 'Robust database design, optimization, and migration services for scalable applications.',
                features: ['Database Design', 'Performance Tuning', 'Data Migration']
              },
              {
                icon: MessageSquare,
                title: 'Chatbot Development',
                description: 'AI-powered chatbots for customer service automation and lead generation.',
                features: ['WhatsApp Bots', 'Website Chat', 'Voice Assistants']
              },
              {
                icon: BarChart3,
                title: 'Analytics & Reporting',
                description: 'Custom dashboards and reporting systems for data-driven decision making.',
                features: ['Custom Dashboards', 'Real-time Analytics', 'Automated Reports']
              },
              {
                icon: Search,
                title: 'SEO Optimization',
                description: 'Comprehensive SEO strategies to improve search rankings and organic traffic.',
                features: ['Technical SEO', 'Content Strategy', 'Link Building']
              },
              {
                icon: Megaphone,
                title: 'Digital Advertising',
                description: 'Targeted advertising campaigns across Google, Facebook, and other platforms.',
                features: ['Google Ads', 'Social Media Ads', 'Retargeting']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-600" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contact"
                  className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300"
                >
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-white mb-4"
            >
              Ready to Transform Your Business?
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
            >
              Let's discuss your project requirements and create a custom solution 
              that drives real results for your business.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/contact"
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link
                to="/portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105"
              >
                View Case Studies
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;