/**
 * About Page Component
 * 
 * Company information page featuring mission, journey, team,
 * and core values. Includes timeline and founder information.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter';
import InteractiveTicker from '../components/InteractiveTicker';
import { 
  Target, 
  Users, 
  TrendingUp,
  CheckCircle,
  Quote,
  Calendar,
  Globe,
  Zap,
  Heart
} from 'lucide-react';

const AboutPage: React.FC = () => {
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
              About <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">VB Groups</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed"
            >
              We're a team of passionate developers, marketers, and strategists 
              dedicated to helping businesses thrive in the digital age.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <motion.div variants={itemVariants}>
              <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-4 rounded-xl inline-block mb-6">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To empower 1000+ businesses with innovative technology solutions 
                and strategic marketing that drives measurable growth and success.
              </p>
              
              <div className="space-y-4">
                {[
                  'Deliver cutting-edge IT solutions',
                  'Provide measurable marketing results',
                  'Build long-term partnerships',
                  'Foster innovation and growth'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-600 to-accent-500 rounded-2xl p-8 text-white">
                <Quote className="w-12 h-12 text-white/20 mb-6" />
                <blockquote className="text-lg lg:text-xl leading-relaxed mb-6">
                  "Every business deserves access to world-class technology and marketing 
                  strategies. Our mission is to democratize these tools and make them 
                  accessible to companies of all sizes."
                </blockquote>
                <cite className="text-blue-100 font-medium">— VB Groups Leadership Team</cite>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Journey & Timeline */}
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
              Our Journey
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              From a small startup to serving clients globally, here's how we've grown 
              and evolved since our founding in 2019.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary-600 to-accent-500 hidden lg:block"></div>
            
            <div className="space-y-12">
              {[
                {
                  year: '2019',
                  title: 'Company Founded',
                  description: 'Started as a small team of 3 passionate developers and marketers with a vision to help businesses grow digitally.',
                  icon: Zap,
                  position: 'left'
                },
                {
                  year: '2020',
                  title: 'First 50 Clients',
                  description: 'Reached our first milestone of 50 satisfied clients, establishing our reputation for quality and reliability.',
                  icon: Users,
                  position: 'right'
                },
                {
                  year: '2021',
                  title: 'Global Expansion',
                  description: 'Expanded our services internationally, serving clients across India, USA, and Europe.',
                  icon: Globe,
                  position: 'left'
                },
                {
                  year: '2022',
                  title: 'AI Integration',
                  description: 'Pioneered AI-powered solutions and automation tools, staying ahead of industry trends.',
                  icon: Zap,
                  position: 'right'
                },
                {
                  year: '2023',
                  title: '200+ Projects',
                  description: 'Successfully completed over 200 projects with a 98% client satisfaction rate.',
                  icon: TrendingUp,
                  position: 'left'
                },
                {
                  year: '2024',
                  title: 'Continued Growth',
                  description: 'Expanding our services and team to better serve our growing client base worldwide.',
                  icon: TrendingUp,
                  position: 'right'
                }
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                    milestone.position === 'right' ? 'lg:text-right' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`${milestone.position === 'right' ? 'lg:order-2' : ''}`}>
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-gradient-to-r from-primary-600 to-accent-500 p-2 rounded-lg">
                          <milestone.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-primary-600 font-bold text-lg">{milestone.year}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {milestone.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex justify-center">
                    <div className="w-4 h-4 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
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
              Our Core Values
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              These fundamental principles guide everything we do and shape 
              the way we work with our clients and team members.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Zap,
                title: 'Innovation',
                description: 'We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.',
                color: 'from-blue-500 to-purple-600'
              },
              {
                icon: Heart,
                title: 'Integrity',
                description: 'We believe in transparent communication, honest practices, and building trust with every interaction.',
                color: 'from-red-500 to-pink-600'
              },
              {
                icon: TrendingUp,
                title: 'Impact',
                description: 'We measure our success by the positive impact we create for our clients and their businesses.',
                color: 'from-green-500 to-teal-600'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  <div className={`bg-gradient-to-r ${value.color} p-4 rounded-full inline-block mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: 500, suffix: '+', label: 'Projects Completed', icon: CheckCircle },
              { number: 200, suffix: '+', label: 'Happy Clients', icon: Users },
              { number: 98, suffix: '%', label: 'Satisfaction Rate', icon: Heart },
              { number: 5, suffix: '+', label: 'Years Experience', icon: Calendar },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-white"
              >
                <div className="bg-white/10 p-4 rounded-full inline-block mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    suffix={stat.suffix}
                    duration={2.5}
                    className="text-white"
                  />
                </div>
                <div className="text-blue-100 text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
              </section>

      {/* Interactive Ticker */}
      <section className="py-8 bg-white">
        <InteractiveTicker variant="achievements" speed="medium" direction="left" />
      </section>
    </div>
  );
};

export default AboutPage;