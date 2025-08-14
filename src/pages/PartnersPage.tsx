/**
 * Partners Page Component
 * 
 * Partnership application form with comprehensive details
 * and partnership benefits showcase.
 * 
 * @author VB Groups
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Handshake, 
  TrendingUp, 
  Shield, 
  Award, 
  Globe, 
  Zap, 
  CheckCircle,
  Upload,
  FileText,
  Send,
  Star
} from 'lucide-react';
import { API_BASE_URL, EMAIL_SERVICE_URL } from '../config';

const PartnersPage: React.FC = () => {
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Details
    fullName: '',
    email: '',
    mobile: '',
    alternatePhone: '',
    city: '',
    state: '',
    country: '',
    dateOfBirth: '',
    
    // Professional Profile
    currentOccupation: '',
    yearsOfExperience: '',
    primaryIndustry: '',
    skillsServices: '',
    
    // Partnership Intent
    areasToPromote: '',
    workingModel: '',
    estimatedLeads: '',
    howDidYouHear: '',
    
    // Payment & Communication
    paymentMethod: '',
    bankDetails: '',
    communicationChannel: '',
    preferredLanguage: '',
    
    // Agreements
    termsAccepted: false,
    privacyAccepted: false,
    marketingOptIn: false,
    digitalSignature: ''
  });

  const [idProofFile, setIdProofFile] = useState<File | null>(null);
  const [addressProofFile, setAddressProofFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'id' | 'address') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert(`File size must be less than 5MB. Current file size: ${(file.size / (1024 * 1024)).toFixed(2)}MB`);
        e.target.value = ''; // Clear the input
        return;
      }
      
      // Check file type
      const allowedTypes = ['.pdf', '.jpg', '.jpeg', '.png'];
      const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
      if (!allowedTypes.includes(fileExt)) {
        alert(`Only PDF, JPG, JPEG, and PNG files are allowed. File type: ${fileExt}`);
        e.target.value = ''; // Clear the input
        return;
      }
      
      if (fileType === 'id') {
        setIdProofFile(file);
      } else {
        setAddressProofFile(file);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsError(false);
    setIsSuccess(false);

    try {
      // Client-side validation
      const requiredFields = [
        'fullName', 'email', 'mobile', 'city', 'state', 'country',
        'currentOccupation', 'yearsOfExperience', 'primaryIndustry', 'skillsServices',
        'areasToPromote', 'workingModel', 'howDidYouHear',
        'paymentMethod', 'communicationChannel', 'termsAccepted', 'privacyAccepted', 'digitalSignature'
      ];

      const missingFields = requiredFields.filter(field => {
        const value = formData[field as keyof typeof formData];
        return !value || (typeof value === 'string' && value.trim() === '');
      });

      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      }

      const formDataToSend = new FormData();
      
      // Append form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (typeof value === 'boolean') {
          formDataToSend.append(key, value ? 'true' : 'false');
        } else {
          formDataToSend.append(key, value);
        }
      });

      // Append files
      if (idProofFile) {
        formDataToSend.append('idProof', idProofFile);
      }
      if (addressProofFile) {
        formDataToSend.append('addressProof', addressProofFile);
      }

      const response = await fetch(`${EMAIL_SERVICE_URL}/partner-application`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          mobile: '',
          alternatePhone: '',
          city: '',
          state: '',
          country: '',
          dateOfBirth: '',
          currentOccupation: '',
          yearsOfExperience: '',
          primaryIndustry: '',
          skillsServices: '',
          areasToPromote: '',
          workingModel: '',
          estimatedLeads: '',
          howDidYouHear: '',
          paymentMethod: '',
          bankDetails: '',
          communicationChannel: '',
          preferredLanguage: '',
          termsAccepted: false,
          privacyAccepted: false,
          marketingOptIn: false,
          digitalSignature: ''
        });
        setIdProofFile(null);
        setAddressProofFile(null);
      } else {
        throw new Error(result.error || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const partnershipBenefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "High Commission Rates",
      description: "Earn competitive commissions ranging from 15-30% on successful referrals and sales."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Exclusive Support",
      description: "Get dedicated partner support, marketing materials, and training resources."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Performance Rewards",
      description: "Unlock bonus rewards, exclusive deals, and recognition for top performers."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Access our extensive network and client base across multiple industries."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fast Payments",
      description: "Quick and reliable payment processing with multiple payment options."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Partner Community",
      description: "Join our exclusive partner network and collaborate with like-minded professionals."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Join Our Partner Network
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-primary-100">
                Grow your business with our comprehensive partnership program
              </p>
              <div className="flex items-center justify-center space-x-8 text-primary-100">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>High Commission Rates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Exclusive Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Global Network</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Partner With Us?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Join our growing network of successful partners and unlock unlimited earning potential 
                with our comprehensive support system and proven track record.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {partnershipBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-primary-100 p-3 rounded-lg w-fit mb-4 text-primary-600">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Partnership Application
              </h2>
              <p className="text-lg text-gray-600">
                Complete the form below to start your partnership journey with us.
              </p>
            </motion.div>

            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-center"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Application Submitted Successfully!</h3>
                <p className="text-green-700">Thank you for your interest in partnering with us. We'll review your application and get back to you within 48 hours.</p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Submit Another Application
                </button>
              </motion.div>
            )}

            {isError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8 text-center"
              >
                <h3 className="text-lg font-semibold text-red-800 mb-2">Submission Error</h3>
                <p className="text-red-700 mb-4">There was an issue submitting your application. Please check all required fields and try again.</p>
                <p className="text-red-600 text-sm mb-4">If the problem persists, contact us directly at +91 08062181876</p>
                <button
                  onClick={() => setIsError(false)}
                  className="mt-4 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </motion.div>
            )}

            {!isSuccess && (
              <motion.form
                variants={itemVariants}
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-xl"
              >
                {/* Personal Details Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-primary-600" />
                    A. Personal Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile/WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alternate Phone (optional)
                      </label>
                      <input
                        type="tel"
                        name="alternatePhone"
                        value={formData.alternatePhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="+91 98765 43211"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Bangalore"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State/Region *
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Karnataka"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country *
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="India"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth (optional)
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Profile Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-primary-600" />
                    B. Professional Profile
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Occupation/Role *
                      </label>
                      <select
                        name="currentOccupation"
                        value={formData.currentOccupation}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select your role</option>
                        <option value="Business Owner">Business Owner</option>
                        <option value="Sales Professional">Sales Professional</option>
                        <option value="Marketing Professional">Marketing Professional</option>
                        <option value="IT Consultant">IT Consultant</option>
                        <option value="Freelancer">Freelancer</option>
                        <option value="Student">Student</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Years of Experience *
                      </label>
                      <select
                        name="yearsOfExperience"
                        value={formData.yearsOfExperience}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select experience</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Primary Industry/Domain Expertise *
                      </label>
                      <textarea
                        name="primaryIndustry"
                        value={formData.primaryIndustry}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="e.g., Technology, Healthcare, Finance, Education, etc."
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Skills/Services You Can Offer *
                      </label>
                      <textarea
                        name="skillsServices"
                        value={formData.skillsServices}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="e.g., Web Development, Digital Marketing, Sales, Consulting, etc."
                      />
                    </div>
                  </div>
                </div>

                {/* Partnership Intent Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Handshake className="w-5 h-5 mr-2 text-primary-600" />
                    C. Partnership Intent
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Areas/Products You Want to Promote or Resell *
                      </label>
                      <textarea
                        name="areasToPromote"
                        value={formData.areasToPromote}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="e.g., Web Development, Mobile Apps, Digital Marketing, E-commerce Solutions, etc."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Working Model *
                      </label>
                      <select
                        name="workingModel"
                        value={formData.workingModel}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select model</option>
                        <option value="Commission-based">Commission-based</option>
                        <option value="Referral">Referral</option>
                        <option value="Reseller">Reseller</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estimated Monthly Leads/Deals (optional)
                      </label>
                      <input
                        type="number"
                        name="estimatedLeads"
                        value={formData.estimatedLeads}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="5"
                        min="0"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        How Did You Hear About Us? *
                      </label>
                      <select
                        name="howDidYouHear"
                        value={formData.howDidYouHear}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select option</option>
                        <option value="Website">Website</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Referral">Referral</option>
                        <option value="Search Engine">Search Engine</option>
                        <option value="Advertisement">Advertisement</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Payment & Communication Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-primary-600" />
                    D. Payment & Communication
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Payment Method *
                      </label>
                      <select
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select method</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="UPI">UPI</option>
                        <option value="PayPal">PayPal</option>
                        <option value="Stripe">Stripe</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Communication Channel *
                      </label>
                      <select
                        name="communicationChannel"
                        value={formData.communicationChannel}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select channel</option>
                        <option value="Email">Email</option>
                        <option value="Phone">Phone</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Telegram">Telegram</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Language (optional)
                      </label>
                      <select
                        name="preferredLanguage"
                        value={formData.preferredLanguage}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select language</option>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Kannada">Kannada</option>
                        <option value="Tamil">Tamil</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bank/UPI Details (if applicable)
                      </label>
                      <textarea
                        name="bankDetails"
                        value={formData.bankDetails}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Bank account details, UPI ID, or other payment information"
                      />
                    </div>
                  </div>
                </div>

                {/* Documents Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary-600" />
                    E. Documents (optional)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ID Proof Upload
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          onChange={(e) => handleFileChange(e, 'id')}
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="idProof"
                        />
                        <label
                          htmlFor="idProof"
                          className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg cursor-pointer transition-colors"
                        >
                          <Upload className="w-5 h-5" />
                          <span>Choose File</span>
                        </label>
                        {idProofFile && (
                          <span className="text-sm text-green-600">{idProofFile.name}</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">PDF, JPG, JPEG, PNG (max 5MB)</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address Proof Upload
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          onChange={(e) => handleFileChange(e, 'address')}
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          id="addressProof"
                        />
                        <label
                          htmlFor="addressProof"
                          className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg cursor-pointer transition-colors"
                        >
                          <Upload className="w-5 h-5" />
                          <span>Choose File</span>
                        </label>
                        {addressProofFile && (
                          <span className="text-sm text-green-600">{addressProofFile.name}</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">PDF, JPG, JPEG, PNG (max 5MB)</p>
                    </div>
                  </div>
                </div>

                {/* Agreements Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-primary-600" />
                    F. Agreements & Consent
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        name="termsAccepted"
                        checked={formData.termsAccepted}
                        onChange={handleInputChange}
                        required
                        className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label className="text-sm text-gray-700">
                        I agree to the <a href="/terms" className="text-primary-600 hover:underline">Terms & Conditions</a> *
                      </label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        name="privacyAccepted"
                        checked={formData.privacyAccepted}
                        onChange={handleInputChange}
                        required
                        className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label className="text-sm text-gray-700">
                        I consent to the <a href="/privacy" className="text-primary-600 hover:underline">Privacy Policy</a> and data processing *
                      </label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        name="marketingOptIn"
                        checked={formData.marketingOptIn}
                        onChange={handleInputChange}
                        className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <label className="text-sm text-gray-700">
                        I opt-in for marketing updates and partnership opportunities
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Digital Signature / Typed Name *
                      </label>
                      <input
                        type="text"
                        name="digitalSignature"
                        value={formData.digitalSignature}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Type your full name as digital signature"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-primary-600 to-accent-500 text-white py-4 px-8 rounded-lg font-semibold hover:from-primary-700 hover:to-accent-600 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Partnership Application</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  <p className="text-sm text-gray-500 mt-4">
                    We'll review your application and get back to you within 48 hours.
                  </p>
                </div>
              </motion.form>
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold mb-4">
                Ready to Start Your Partnership Journey?
              </h2>
              <p className="text-xl mb-8 text-primary-100">
                Join hundreds of successful partners who are already growing their business with us.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>High Commission Rates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Exclusive Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Global Network</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PartnersPage; 