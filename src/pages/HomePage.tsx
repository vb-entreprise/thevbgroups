/**
 * Home Page Component
 * 
 * Main landing page featuring hero section, services overview,
 * client testimonials, and call-to-action sections. Includes
 * animations and responsive design.
 * 
 * @author VB Entreprise
 */

import React from 'react';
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
  MessageCircle
} from 'lucide-react';

const HomePage: React.FC = () => {
  // Handle general inquiry click
  const handleInquiry = () => {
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
      {/* Hero Section - Matching Reference Design */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'var(--hero-gradient)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Subtle Gradient Overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(108,77,255,0.2),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(26,115,232,0.2),transparent_50%)]"></div>
          {/* Dark Overlay for Contrast */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
        </div>

        {/* Subtle Animated Particles */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-vb-purple/30 rounded-full blur-3xl"
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-vb-primary/30 rounded-full blur-3xl"
            animate={{
              y: [0, 40, 0],
              x: [0, -30, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10"
          >
            {/* Badge with Icon and Pulse */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium shadow-lg"
            >
              <Zap className="w-4 h-4 text-vb-mint" />
              <span>Transforming Ideas into Digital Reality</span>
              <motion.div
                className="w-2 h-2 bg-vb-mint rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.6, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>

            {/* Main Heading with Gradient Text */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-white"
                >
                  We Build
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="bg-gradient-to-r from-white via-vb-mint to-white bg-clip-text text-transparent drop-shadow-sm pb-3"
                  style={{
                    backgroundSize: "200% auto",
                  }}
                >
                  Digital Experiences
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="text-white"
                >
                  That Matter
                </motion.div>
              </h1>
            </motion.div>

            {/* Subtitle with Highlighted Keywords */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed px-4 drop-shadow-sm"
            >
              From concept to launch, we craft{' '}
              <span className="text-vb-mint font-medium">cutting-edge web solutions</span>,{ }
              <span className="text-white font-medium">mobile applications</span>, and{ }
              <span className="text-vb-mint font-medium">growth strategies</span>{ }
              that drive real results.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-2 bg-vb-mint text-vb-charcoal px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:bg-white overflow-hidden"
                >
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
                  className="group inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-vb-mint hover:text-vb-mint hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
                >
                  <span>Explore Our Work</span>
                  <Star className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Interactive Ticker - Stats */}
      <section className="py-8 bg-gradient-to-r from-vb-primary/5 to-vb-purple/5">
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
                <div className="bg-gradient-to-r from-vb-primary/10 to-vb-purple/10 p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-vb-primary" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-vb-primary transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-vb-mint mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/services"
                  className="inline-flex items-center text-vb-primary font-medium mt-6 hover:text-vb-purple transition-colors duration-300"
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


      {/* Why Choose Us Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-vb-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-vb-purple/10 rounded-full blur-3xl"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-4xl font-bold text-vb-primary mb-2">Quality First</h4>
                    <p className="text-sm text-gray-600">Dedicated to delivering excellence in every project</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-4xl font-bold text-vb-mint mb-2">Client Focused</h4>
                    <p className="text-sm text-gray-600">Building lasting partnerships with our clients</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-4xl font-bold text-vb-purple mb-2">Innovation</h4>
                    <p className="text-sm text-gray-600">Staying ahead with cutting-edge technologies</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-4xl font-bold text-vb-magenta mb-2">Reliable</h4>
                    <p className="text-sm text-gray-600">Consistent support during business hours</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Why Industry Leaders Choose <span className="text-vb-primary">VB Groups</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We don't just build websites; we build digital ecosystems that drive revenue.
                Our integrated approach combines design, technology, and marketing to create
                solutions that actually work for your business.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: 'Data-Driven Strategy',
                    description: 'Every decision is backed by analytics and market research.'
                  },
                  {
                    title: 'Transparent Communication',
                    description: 'Real-time updates and direct access to your project team.'
                  },
                  {
                    title: 'Future-Proof Technology',
                    description: 'Built on scalable stacks that grow with your business.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="w-6 h-6 text-vb-mint" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  to="/about"
                  className="text-vb-primary font-semibold hover:text-vb-purple transition-colors inline-flex items-center"
                >
                  More About Us <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Ticker - Achievements */}
      <section className="py-8 bg-gradient-to-r from-primary-600 to-accent-600">
        <InteractiveTicker variant="achievements" speed="fast" direction="left" />
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(108,77,255,0.2),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,240,255,0.1),transparent_50%)]"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Ready to take your business to the next level?
            Book your free strategy call today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleInquiry}
              className="bg-vb-mint text-vb-charcoal px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-lg hover:shadow-vb-mint/50"
            >
              Book Free Consultation
            </button>
            <Link
              to="/contact"
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;