/**
 * Home Page Component
 * 
 * Main landing page featuring hero section, services overview,
 * client testimonials, and call-to-action sections. Includes
 * animations and responsive design.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import InteractiveTicker from '../components/InteractiveTicker';
import AnimatedCounter from '../components/AnimatedCounter';
import InteractiveBackground from '../components/InteractiveBackground';
import { 
  Code, 
  Smartphone, 
  TrendingUp, 
  Zap, 
  Star, 
  ArrowRight,
  CheckCircle,
  Users,
  Clock,
  ShoppingCart,
  MessageCircle,
  Rocket,
  X,
  FileText,
  Brain,
  DollarSign,
  Crown
} from 'lucide-react';
import { API_BASE_URL } from '../config';
// import { trackPackageInquiry, trackButtonClick } from '../utils/analytics';

const HomePage: React.FC = () => {
  // State for package inquiry form modal
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [isSubmittingPackage, setIsSubmittingPackage] = useState(false);
  const [packageForm, setPackageForm] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    business: '',
    packageName: ''
  });

  // Handle package inquiry form submission
  const handlePackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPackage(true);
    
    try {
      // Send email notification
      const response = await fetch(`${API_BASE_URL}/package-inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(packageForm),
      });

      const result = await response.json();
      
      if (result.success) {
        // Success feedback
        alert('Inquiry submitted successfully! We\'ll get back to you soon.');
        console.log('Package inquiry submitted successfully:', result);
        setIsPackageModalOpen(false);
        // Reset form
        setPackageForm({ name: '', email: '', phone: '', whatsapp: '', business: '', packageName: '' });
      } else {
        // Error feedback
        alert('Failed to submit inquiry. Please try again or contact us directly.');
        console.error('Package inquiry submission failed:', result.error);
      }
    } catch (error) {
      // Network error feedback
      alert('Failed to submit inquiry. Please check your connection and try again.');
      console.error('Error submitting package inquiry:', error);
    } finally {
      setIsSubmittingPackage(false);
    }
  };

  // Handle Package Inquiry click
  const handlePackageInquiry = (packageName: string) => {
    // Track the package inquiry
    // trackPackageInquiry(packageName);
    
    // Track button click
    // trackButtonClick('package_inquiry', 'homepage_packages');
    
    // Open Calendly link in new tab
    const calendlyUrl = 'https://calendly.com/thevbgroups/15-min-fit-call?month=2025-07';
    window.open(calendlyUrl, '_blank');
  };

  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Innovative Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Dynamic Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.2),transparent_50%)]"></div>
        </div>
        
        {/* Animated Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating Elements */}
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"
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
            className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-20 blur-xl"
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
          <motion.div
            className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 blur-xl"
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>

        {/* Interactive Background */}
        <InteractiveBackground variant="geometric" />
        
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {/* Innovative Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium"
            >
              <Zap className="w-4 h-4 mr-2 text-yellow-400" />
              <span>Transforming Ideas into Digital Reality</span>
              <motion.div
                className="ml-2 w-2 h-2 bg-green-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>

            {/* Dynamic Title with Typewriter Effect */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  We Build
                </motion.span>
                <br />
                                 <motion.span
                   className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.8, duration: 0.8 }}
                   style={{
                     backgroundImage: "linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6, #60a5fa)"
                   }}
                 >
                  Digital Experiences
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                  className="text-white/90"
                >
                  That Matter
                </motion.span>
              </h1>
            </motion.div>
            
            {/* Enhanced Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="text-lg sm:text-xl lg:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed"
            >
              From concept to launch, we craft{' '}
              <span className="text-blue-400 font-semibold">cutting-edge web solutions</span>,{' '}
              <span className="text-purple-400 font-semibold">mobile applications</span>, and{' '}
              <span className="text-pink-400 font-semibold">growth strategies</span> that drive real results.
            </motion.p>
            
            {/* Interactive CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  // onClick={() => trackButtonClick('start_project', 'hero_section')}
                  className="group relative bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10">Start Your Project</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/portfolio"
                  // onClick={() => trackButtonClick('explore_portfolio', 'hero_section')}
                  className="group relative border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-white/60 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center space-x-2"
                >
                  <span>Explore Our Work</span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Star className="w-5 h-5" />
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
            
            {/* Enhanced Stats with Glassmorphism */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-16 max-w-5xl mx-auto"
            >
              {[
                { number: 500, suffix: '+', label: 'Projects Delivered', icon: Code },
                { number: 200, suffix: '+', label: 'Happy Clients', icon: Users },
                { number: 98, suffix: '%', label: 'Success Rate', icon: TrendingUp },
                { number: 24, suffix: '/7', label: 'Support Available', icon: Clock },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="group relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + index * 0.1 }}
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg">
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
                    <AnimatedCounter 
                      end={stat.number} 
                      suffix={stat.suffix}
                      duration={2.5}
                      className="text-white"
                    />
                  </div>
                  <div className="text-sm lg:text-base text-white/70">{stat.label}</div>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </motion.div>

            
          </motion.div>
        </div>

        
      </motion.section>

      {/* Interactive Ticker - Stats */}
      <section className="py-8 bg-gradient-to-r from-primary-50 to-accent-50">
        <InteractiveTicker variant="stats" speed="medium" direction="left" />
      </section>

      {/* Services Overview Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Complete Digital Solutions
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              From development to marketing, we provide end-to-end solutions 
              to accelerate your business growth.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Code,
                title: 'Web & App Development',
                description: 'Custom websites and mobile apps built with cutting-edge technologies like React, Next.js, and React Native.',
                features: ['Responsive Design', 'Performance Optimized', 'SEO Friendly']
              },
              {
                icon: TrendingUp,
                title: 'Digital Marketing',
                description: 'Data-driven marketing strategies that deliver measurable results and accelerate your business growth.',
                features: ['SEO & SEM', 'Social Media', 'Content Marketing']
              },
              {
                icon: Zap,
                title: 'Automation & AI',
                description: 'Streamline your operations with intelligent automation solutions and AI-powered tools.',
                features: ['Process Automation', 'AI Chatbots', 'Workflow Integration']
              },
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
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/services"
                  className="inline-flex items-center text-primary-600 font-medium mt-6 hover:text-primary-700 transition-colors duration-300"
                >
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
              </section>

      {/* Interactive Ticker - Technologies */}
      <section className="py-8 bg-gray-100">
        <InteractiveTicker variant="technologies" speed="slow" direction="left" />
      </section>

      {/* Service Offers Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Ready-to-Launch Business Solutions
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Proven packages designed for different business stages. 
              From quick launch to full-scale automation—delivered on time, guaranteed.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Rocket,
                title: '🚀 Velocity Launch Site',
                subtitle: '3-Day Website',
                description: 'Get online in 72 hours with a lead-capturing website.',
                priceAnchor: 'Normally $3,000+',
                price: '$1,280',
                features: [
                  { name: '3-Day delivery guaranteed', included: true },
                  { name: 'Responsive React/Next site', included: true },
                  { name: 'SEO & performance optimized', included: true },
                  { name: 'Conversion-focused design', included: true },
                  { name: 'WhatsApp/Email lead capture', included: true },
                  { name: 'GA4 tracking + admin guide', included: true },
                  { name: '7-Day post-launch support', included: true }
                ],
                gradient: 'from-blue-500 to-cyan-500',
                bgGradient: 'from-blue-50 to-cyan-50',
                ctaPrimary: 'Launch in 3 Days',
                ctaSecondary: 'Learn More'
              },
              {
                icon: ShoppingCart,
                title: '🛒 Cashflow Store Kit',
                subtitle: '5-Day E-commerce',
                description: 'Start selling online with payments live in 5 days.',
                priceAnchor: 'Agency quote: $5–7K',
                price: '$2,480',
                features: [
                  { name: '5-Day delivery', included: true },
                  { name: 'Store setup + customization', included: true },
                  { name: '10 products + collections', included: true },
                  { name: 'Payment gateway integration', included: true },
                  { name: 'Cart recovery automation', included: true },
                  { name: 'SEO + Meta Pixel setup', included: true },
                  { name: 'Admin training + support', included: true }
                ],
                gradient: 'from-emerald-500 to-teal-500',
                bgGradient: 'from-emerald-50 to-teal-50',
                popular: true,
                ctaPrimary: 'Start Selling',
                ctaSecondary: 'Get Details'
              },
              {
                icon: Brain,
                title: '🤖 Pipeline Autopilot OS',
                subtitle: '7-Day Automation',
                description: 'Automate lead capture and follow-up without hiring more reps.',
                price: '$1,960',
                features: [
                  { name: 'CRM setup (HubSpot/Pipedrive/Notion)', included: true },
                  { name: 'WhatsApp + Email sequences', included: true },
                  { name: 'Lead scoring & routing', included: true },
                  { name: 'Forms & chatbot integration', included: true },
                  { name: 'Analytics dashboard', included: true },
                  { name: 'SOP docs + training', included: true },
                  { name: '21-Day optimization period', included: true }
                ],
                gradient: 'from-purple-500 to-pink-500',
                bgGradient: 'from-purple-50 to-pink-50',
                ctaPrimary: 'Automate Pipeline',
                ctaSecondary: 'Explore Now'
              },
              {
                icon: Crown,
                title: '⚡️ TractionOS Bundle',
                subtitle: '🚀 30-Day Complete Solution',
                description: 'Complete MVP delivered in 30 days - guaranteed!',
                price: '$14,800',
                priceNote: '(or 2 × $7,900)',
                guarantee: '🚀 Ship by Day 30 or work free + $500/week credit',
                features: [
                  { name: 'Strategy workshop + architecture', included: true },
                  { name: 'Figma prototype + brand kit', included: true },
                  { name: 'Full-stack web app + mobile wrapper', included: true },
                  { name: 'Conversion site + payment integration', included: true },
                  { name: 'CRM + automation system', included: true },
                  { name: 'Analytics + 30-day support', included: true },
                  { name: '90-day roadmap + launch assets', included: true }
                ],
                gradient: 'from-orange-500 to-red-500',
                bgGradient: 'from-orange-50 to-red-50',
                ctaPrimary: 'Own My Market',
                ctaSecondary: 'Get Started'
              }
            ].map((offer, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border package-card ${
                  offer.popular ? 'border-emerald-200 ring-2 ring-emerald-100' : 
                  offer.title.includes('TractionOS') ? 'border-orange-200 ring-2 ring-orange-100' : 'border-gray-100'
                } overflow-hidden group h-full flex flex-col`}
              >
                {/* Popular Badge */}
                {offer.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold package-badge">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* TractionOS Guarantee Badge */}
                {offer.title.includes('TractionOS') && (
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold package-badge">
                      30 Days
                    </div>
                  </div>
                )}

                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${offer.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col h-full">
                  {/* Header Section */}
                  <div className="text-center mb-4">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${offer.gradient} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                      <offer.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">{offer.title}</h3>
                    <p className="text-xs text-gray-500 font-medium mb-2">{offer.subtitle}</p>
                    <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">{offer.description}</p>
                  </div>
                  
                  {/* Pricing Section */}
                  <div className="mb-4 text-center">
                    {offer.priceAnchor && (
                      <p className="text-xs text-gray-400 mb-1 line-through">{offer.priceAnchor}</p>
                    )}
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-xl font-bold text-gray-900">{offer.price}</span>
                      {offer.priceNote && (
                        <span className="text-xs text-gray-500">{offer.priceNote}</span>
                      )}
                    </div>
                    {offer.guarantee && (
                      <div className={`mt-2 p-2 rounded-lg ${offer.title.includes('TractionOS') ? 'guarantee-highlight' : 'bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200'}`}>
                        <p className={`text-xs font-semibold text-center line-clamp-2 ${offer.title.includes('TractionOS') ? 'text-orange-800' : 'text-orange-700'}`}>{offer.guarantee}</p>
                      </div>
                    )}
                  </div>

                  {/* Features List - Compact */}
                  <div className="flex-1 mb-4 features-list">
                    <div className="space-y-2">
                      {offer.features.slice(0, 6).map((feature, idx) => (
                        <div key={idx} className="flex items-start">
                          {feature.included ? (
                            <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-4 h-4 text-gray-300 mr-2 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-xs leading-relaxed ${feature.included ? 'text-gray-700' : 'text-gray-400'} line-clamp-2`}>
                            {feature.name}
                          </span>
                        </div>
                      ))}
                      {offer.features.length > 6 && (
                        <div className="text-xs text-gray-500 text-center pt-2">
                          +{offer.features.length - 6} more features
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Primary CTA Button */}
                  <div className="mt-auto cta-section">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePackageInquiry(offer.title)}
                      className={`w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r ${offer.gradient} hover:shadow-lg transition-all duration-300 group/btn text-sm`}
                    >
                      <span className="line-clamp-1">{offer.ctaPrimary}</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">
              Need something custom? Let's discuss your specific requirements.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300"
            >
              Contact us for a custom quote <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Why Choose VB Groups?
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              We combine technical expertise with strategic thinking to deliver 
              solutions that drive real business results.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Clock,
                title: 'Lightning Fast Delivery',
                description: 'We deliver projects 50% faster than industry average without compromising on quality.',
                metric: 50,
                suffix: '% Faster'
              },
              {
                icon: TrendingUp,
                title: 'Proven ROI',
                description: 'Our clients see an average of 300% ROI within the first 6 months of implementation.',
                metric: 300,
                suffix: '% ROI'
              },
              {
                icon: TrendingUp,
                title: 'Scalable Solutions',
                description: 'Built to grow with your business, our solutions scale seamlessly as you expand.',
                metric: 100,
                suffix: '% Scalable'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-gradient-to-r from-primary-600 to-accent-500 p-4 rounded-full inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    <AnimatedCounter 
                      end={feature.metric} 
                      suffix={feature.suffix}
                      duration={2}
                    />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
              </section>





      {/* Interactive Ticker - Achievements */}
      <section className="py-8 bg-gradient-to-r from-primary-600 to-accent-600">
        <InteractiveTicker variant="achievements" speed="fast" direction="left" />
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
              Ready to Scale Your Business?
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
            >
              Let's discuss how we can help you achieve your growth goals with our 
              proven strategies and cutting-edge solutions.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/contact"
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link
                to="/portfolio"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105"
              >
                View Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Package Inquiry Form Modal */}
      {isPackageModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setIsPackageModalOpen(false)}
            ></div>

            {/* Modal panel */}
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Inquiry for {selectedPackage}
                </h3>
                <button
                  onClick={() => setIsPackageModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handlePackageSubmit} className="space-y-4">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={packageForm.name}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={packageForm.email}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={packageForm.phone}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* WhatsApp Field */}
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    value={packageForm.whatsapp}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, whatsapp: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="+91 98765 43210 (optional)"
                  />
                </div>

                {/* Business Field */}
                <div>
                  <label htmlFor="business" className="block text-sm font-medium text-gray-700 mb-1">
                    Business/Company Name *
                  </label>
                  <input
                    type="text"
                    id="business"
                    required
                    value={packageForm.business}
                    onChange={(e) => setPackageForm(prev => ({ ...prev, business: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Your business name"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmittingPackage}
                    className={`w-full font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center ${
                      isSubmittingPackage 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg'
                    }`}
                  >
                    {isSubmittingPackage ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;