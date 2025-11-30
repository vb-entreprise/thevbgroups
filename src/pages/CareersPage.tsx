/**
 * Careers Page Component
 * 
 * Professional careers page showcasing company culture, open positions,
 * benefits, and application process. Features job filtering and detailed
 * job descriptions with application forms.
 * 
 * @author VB Entreprise
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  Users, 
  Heart,
  TrendingUp,
  BookOpen,
  Coffee,
  Laptop,
  Globe,
  Zap,
  Code,
  Megaphone,
  BarChart3,
  ArrowRight,
  Filter,
  Search,
  CheckCircle,
  Star,
  Calendar,
  DollarSign
} from 'lucide-react';
import JobApplicationForm from '../components/JobApplicationForm';

const CareersPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [isApplicationFormOpen, setIsApplicationFormOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>('');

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

  const departments = ['All', 'Development', 'Design', 'Media', 'Marketing', 'Management', 'Operations'];

  const jobOpenings = [
    {
      id: 1,
      title: 'React and Node.js Developer',
      department: 'Development',
      location: 'Remote',
      type: 'Full-time',
      experience: '1-5 years',
      salary: '₹10k-40k per month',
      description: 'Join our development team to build cutting-edge web applications using React, Node.js, and modern technologies.',
      requirements: [
        'Experience with React.js and Node.js',
        'Strong knowledge of JavaScript/TypeScript',
        'Understanding of RESTful APIs',
        'Knowledge of databases (MongoDB/MySQL)',
        'Git version control experience',
        'Problem-solving and debugging skills'
      ],
      responsibilities: [
        'Develop and maintain React applications',
        'Build backend APIs with Node.js',
        'Collaborate with design and frontend teams',
        'Write clean, maintainable code',
        'Participate in code reviews',
        'Stay updated with latest technologies'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Remote Work', 'Financial Planning'],
      featured: true
    },
    {
      id: 2,
      title: 'Graphic Designer',
      department: 'Design',
      location: 'Gujarat, India',
      type: 'Full-time',
      experience: '1-4 years',
      salary: '₹10k-40k per month',
      description: 'Create stunning visual designs for digital and print media that captivate audiences and communicate brand messages effectively.',
      requirements: [
        'Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
        'Strong portfolio of design work',
        'Understanding of design principles and typography',
        'Knowledge of branding and visual identity',
        'Ability to work with tight deadlines',
        'Creative thinking and attention to detail'
      ],
      responsibilities: [
        'Design marketing materials and brand assets',
        'Create social media graphics and web designs',
        'Develop visual concepts and layouts',
        'Collaborate with marketing and content teams',
        'Maintain brand consistency across all materials',
        'Present design concepts to clients'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Creative Freedom', 'Financial Planning'],
      featured: true
    },
    {
      id: 3,
      title: 'Video Editor',
      department: 'Media',
      location: 'Gujarat, India',
      type: 'Full-time',
      experience: '1-4 years',
      salary: '₹10k-40k per month',
      description: 'Edit and produce high-quality video content for marketing campaigns, social media, and client projects.',
      requirements: [
        'Proficiency in video editing software (Premiere Pro, After Effects, Final Cut Pro)',
        'Strong understanding of video production workflow',
        'Knowledge of color correction and audio editing',
        'Experience with motion graphics and animations',
        'Creative storytelling abilities',
        'Attention to detail and deadline management'
      ],
      responsibilities: [
        'Edit promotional videos and marketing content',
        'Create engaging social media video content',
        'Add motion graphics and visual effects',
        'Color grade and enhance video quality',
        'Collaborate with creative and marketing teams',
        'Manage video assets and project files'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Latest Software', 'Financial Planning'],
      featured: true
    },
    {
      id: 4,
      title: 'Photographer',
      department: 'Media',
      location: 'Gujarat, India',
      type: 'Full-time',
      experience: '1-4 years',
      salary: '₹10k-40k per month',
      description: 'Capture high-quality photographs for marketing campaigns, product shoots, events, and client projects.',
      requirements: [
        'Proficiency with professional camera equipment',
        'Strong portfolio of photography work',
        'Knowledge of lighting techniques and composition',
        'Experience with photo editing software (Lightroom, Photoshop)',
        'Understanding of different photography styles',
        'Ability to work in various environments'
      ],
      responsibilities: [
        'Conduct product and marketing photoshoots',
        'Capture event and corporate photography',
        'Edit and retouch photographs',
        'Manage photography equipment and setup',
        'Collaborate with creative and marketing teams',
        'Deliver high-quality images on schedule'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Equipment Access', 'Financial Planning'],
      featured: true
    },
    {
      id: 5,
      title: 'Content Writer',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      experience: '1-4 years',
      salary: '₹10k-40k per month',
      description: 'Create compelling written content for websites, blogs, social media, and marketing campaigns.',
      requirements: [
        'Excellent writing and editing skills',
        'Understanding of SEO content optimization',
        'Research and fact-checking abilities',
        'Knowledge of different content formats',
        'Social media content creation experience',
        'Ability to adapt writing style for different audiences'
      ],
      responsibilities: [
        'Write blog posts and website content',
        'Create social media content and captions',
        'Develop marketing copy and campaigns',
        'Research industry topics and trends',
        'Optimize content for search engines',
        'Collaborate with marketing and design teams'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Remote Work', 'Financial Planning'],
      featured: true
    },
    {
      id: 6,
      title: 'Software Developer',
      department: 'Development',
      location: 'Gujarat, India',
      type: 'Full-time',
      experience: '1-5 years',
      salary: '₹10k-40k per month',
      description: 'Develop custom software solutions and applications using various programming languages and technologies.',
      requirements: [
        'Proficiency in programming languages (Python, Java, C#, etc.)',
        'Understanding of software development lifecycle',
        'Database design and management skills',
        'Knowledge of version control systems',
        'Problem-solving and analytical thinking',
        'Ability to work with technical documentation'
      ],
      responsibilities: [
        'Develop custom software applications',
        'Write clean, efficient, and maintainable code',
        'Debug and troubleshoot software issues',
        'Collaborate with development team',
        'Participate in code reviews and testing',
        'Document technical specifications'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Skill Development', 'Financial Planning'],
      featured: true
    },
    {
      id: 7,
      title: 'Project Manager',
      department: 'Management',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-6 years',
      salary: '₹10k-40k per month',
      description: 'Lead and manage projects from inception to completion, ensuring timely delivery and client satisfaction.',
      requirements: [
        'Project management experience and methodologies',
        'Strong leadership and communication skills',
        'Understanding of software development processes',
        'Experience with project management tools',
        'Client relationship management skills',
        'Problem-solving and decision-making abilities'
      ],
      responsibilities: [
        'Plan and manage project timelines and resources',
        'Coordinate with development and design teams',
        'Communicate with clients and stakeholders',
        'Monitor project progress and quality',
        'Manage project budgets and deliverables',
        'Ensure projects meet requirements and deadlines'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Remote Work', 'Financial Planning'],
      featured: true
    },
    {
      id: 8,
      title: 'Automation Engineer',
      department: 'Operations',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-5 years',
      salary: '₹10k-40k per month',
      description: 'Design and implement automation solutions to streamline business processes and improve efficiency.',
      requirements: [
        'Experience with automation tools and frameworks',
        'Programming skills (Python, JavaScript, etc.)',
        'Understanding of CI/CD pipelines',
        'Knowledge of testing automation',
        'Problem-solving and analytical skills',
        'Experience with cloud platforms'
      ],
      responsibilities: [
        'Develop automation scripts and workflows',
        'Implement CI/CD pipelines',
        'Automate testing and deployment processes',
        'Monitor and optimize automated systems',
        'Collaborate with development teams',
        'Document automation processes'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Remote Work', 'Financial Planning'],
      featured: true
    },
    {
      id: 9,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      experience: '1-4 years',
      salary: '₹10k-40k per month',
      description: 'Create beautiful, user-centered designs for web and mobile applications that delight our clients.',
      requirements: [
        'Proficiency in design tools (Figma, Adobe XD, Sketch)',
        'Strong portfolio of UI/UX design work',
        'Understanding of user experience principles',
        'Knowledge of design systems and patterns',
        'User research and testing experience',
        'Basic understanding of frontend development'
      ],
      responsibilities: [
        'Design user interfaces for web and mobile',
        'Create wireframes and interactive prototypes',
        'Conduct user research and usability testing',
        'Develop and maintain design systems',
        'Collaborate with development teams',
        'Present design concepts to clients'
      ],
      benefits: ['Health Insurance', 'Project Incentives', 'Remote Work', 'Financial Planning'],
      featured: true
    }
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesFilter = activeFilter === 'All' || job.department === activeFilter;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const benefits = [
    {
      icon: Heart,
      title: 'Health Insurance',
      description: 'Comprehensive health insurance coverage for you and your family.',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: DollarSign,
      title: 'Project-Based Incentives',
      description: 'Additional incentives based on successful project completion and performance.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Laptop,
      title: 'Remote Work Options',
      description: 'Work remotely for most positions with flexible working arrangements.',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: TrendingUp,
      title: 'Financial Planning',
      description: 'Long-term investment planning assistance with financial experts.',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: MapPin,
      title: 'Modern Office',
      description: 'Beautiful office location in Gujarat with all modern amenities.',
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Coffee,
      title: 'Great Culture',
      description: 'Collaborative environment with supportive team culture and growth opportunities.',
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  const getDepartmentIcon = (department: string) => {
    switch (department) {
      case 'Development':
        return Code;
      case 'Marketing':
        return Megaphone;
      case 'Design':
        return Zap;
      case 'Media':
        return Star;
      case 'Management':
        return Users;
      case 'Operations':
        return BarChart3;
      default:
        return Users;
    }
  };

  const handleApplyClick = (jobTitle: string) => {
    setSelectedJobTitle(jobTitle);
    setIsApplicationFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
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
              Join Our <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">Amazing Team</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-4"
            >
              Be part of a dynamic team that's shaping the future of digital innovation. 
              We're looking for passionate individuals who want to make a real impact.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center text-gray-600 mb-8"
            >
              <MapPin className="w-5 h-5 mr-2" />
              <span>Office Location: Gujarat, India | Remote & On-site Opportunities</span>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#open-positions"
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-full font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                View Open Positions
              </a>
              <a
                href="#culture"
                className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-all duration-300"
              >
                Learn About Our Culture
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Company Culture Section */}
      <section id="culture" className="py-20 lg:py-24 bg-white">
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
              Why Work With Us?
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              We believe in creating an environment where talented individuals can thrive, 
              grow, and make meaningful contributions to exciting projects.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${benefit.color} p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: 'Growing', label: 'Team', icon: Users },
              { number: 'Strong', label: 'Company Culture', icon: Heart },
              { number: 'Career', label: 'Growth Opportunities', icon: TrendingUp },
              { number: 'Diverse', label: 'Team Environment', icon: Calendar },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-white"
              >
                <div className="bg-white/10 p-4 rounded-full inline-block mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100 text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Open Positions
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Find your next career opportunity and join our mission to help businesses 
              grow through innovative technology solutions.
            </motion.p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-12"
          >
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search positions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              <div className="flex items-center space-x-2 text-gray-600 mr-4">
                <Filter className="w-5 h-5" />
                <span className="font-medium">Department:</span>
              </div>
              {departments.map((department) => (
                <button
                  key={department}
                  onClick={() => setActiveFilter(department)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeFilter === department
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {department}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Job Listings */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${searchTerm}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {filteredJobs.map((job) => {
                const DepartmentIcon = getDepartmentIcon(job.department);
                
                return (
                  <motion.div
                    key={job.id}
                    variants={itemVariants}
                    className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 ${
                      job.featured ? 'ring-2 ring-primary-200' : ''
                    }`}
                  >
                    <div className="p-6 lg:p-8">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="bg-gradient-to-r from-primary-100 to-accent-100 p-3 rounded-xl">
                              <DepartmentIcon className="w-6 h-6 text-primary-600" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-3">
                                <h3 className="text-xl lg:text-2xl font-semibold text-gray-900">
                                  {job.title}
                                </h3>
                                {job.featured && (
                                  <span className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                                    <Star className="w-3 h-3" />
                                    <span>Featured</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-gray-600 mt-1">{job.description}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4 text-primary-500" />
                              <span>{job.department}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-primary-500" />
                              <span>{job.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-primary-500" />
                              <span>{job.type}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <DollarSign className="w-4 h-4 text-primary-500" />
                              <span>{job.salary}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 lg:mt-0 lg:ml-8 flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                            className="border-2 border-primary-600 text-primary-600 px-6 py-2 rounded-full font-medium hover:bg-primary-600 hover:text-white transition-all duration-300"
                          >
                            {selectedJob === job.id ? 'Hide Details' : 'View Details'}
                          </button>
                          <button 
                            onClick={() => handleApplyClick(job.title)}
                            className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-2 rounded-full font-medium hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                      
                      {/* Job Details */}
                      <AnimatePresence>
                        {selectedJob === job.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-8 pt-8 border-t border-gray-200"
                          >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h4>
                                <ul className="space-y-2">
                                  {job.requirements.map((req, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                      <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                                      <span className="text-gray-600">{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Responsibilities</h4>
                                <ul className="space-y-2">
                                  {job.responsibilities.map((resp, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                      <ArrowRight className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                                      <span className="text-gray-600">{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            
                            <div className="mt-6">
                              <h4 className="text-lg font-semibold text-gray-900 mb-4">Benefits</h4>
                              <div className="flex flex-wrap gap-2">
                                {job.benefits.map((benefit, idx) => (
                                  <span
                                    key={idx}
                                    className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm font-medium"
                                  >
                                    {benefit}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredJobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No positions found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Don't See the Right Role?
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto"
            >
              We're always looking for talented individuals who share our passion for innovation. 
              Send us your resume and let's explore how you can contribute to our mission.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a
                href="mailto:careers@vbgroups.com"
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <span>Send Your Resume</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              
              <a
                href="/contact"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-primary-600 hover:text-primary-600 transition-all duration-300"
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <JobApplicationForm
        isOpen={isApplicationFormOpen}
        onClose={() => setIsApplicationFormOpen(false)}
        jobTitle={selectedJobTitle}
      />
    </div>
  );
};

export default CareersPage;