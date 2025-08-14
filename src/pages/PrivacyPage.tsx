/**
 * Privacy Policy Page Component
 * 
 * Comprehensive privacy policy covering data collection, usage, and protection
 * for VB Groups' website and services, compliant with privacy regulations.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Eye,
  Database,
  UserCheck,
  AlertCircle,
  CheckCircle,
  Mail,
  Phone,
  Globe,
  Cookie
} from 'lucide-react';

const PrivacyPage: React.FC = () => {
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

  const sections = [
    {
      title: "1. Information We Collect",
      icon: Database,
      content: `We collect information to provide better services to all our users. The types of information we collect include:

Personal Information:
• Name, email address, phone number, and company details
• Contact preferences and communication history
• Project requirements and business information
• Payment and billing information

Technical Information:
• IP address, browser type, and device information
• Website usage data and analytics
• Cookies and similar tracking technologies
• Log files and server data

Business Information:
• Project specifications and requirements
• Communication records and meeting notes
• Performance metrics and results data
• Feedback and testimonials`
    },
    {
      title: "2. How We Use Your Information",
      icon: UserCheck,
      content: `We use the collected information for the following purposes:

Service Delivery:
• Providing requested IT and marketing services
• Project management and communication
• Customer support and technical assistance
• Quality assurance and service improvement

Business Operations:
• Processing payments and managing accounts
• Sending service updates and important notifications
• Marketing our services (with your consent)
• Legal compliance and fraud prevention

Analytics and Improvement:
• Website performance optimization
• Service enhancement and development
• Understanding user behavior and preferences
• Creating aggregated, non-personal statistics`
    },
    {
      title: "3. Information Sharing and Disclosure",
      icon: Eye,
      content: `We respect your privacy and do not sell or rent your personal information. We may share information in these limited circumstances:

Service Providers:
• Third-party vendors who assist in service delivery
• Payment processors for billing and transactions
• Cloud hosting and infrastructure providers
• Analytics and marketing platforms (anonymized data)

Legal Requirements:
• When required by law or legal process
• To protect our rights and property
• To ensure safety and security
• In connection with business transfers or mergers

With Your Consent:
• When you explicitly authorize sharing
• For testimonials and case studies (with approval)
• For partnership opportunities
• For marketing collaborations`
    },
    {
      title: "4. Data Security and Protection",
      icon: Lock,
      content: `We implement comprehensive security measures to protect your information:

Technical Safeguards:
• SSL encryption for data transmission
• Secure cloud storage with access controls
• Regular security audits and monitoring
• Multi-factor authentication for team access

Administrative Safeguards:
• Employee training on data protection
• Confidentiality agreements for all staff
• Regular policy reviews and updates
• Incident response procedures

Physical Safeguards:
• Secure office environments
• Controlled access to equipment
• Proper disposal of sensitive materials
• Backup and disaster recovery systems

Data Retention:
• We retain data only as long as necessary for business purposes
• Automatic deletion of expired data
• Secure disposal of obsolete information
• Client-requested data deletion available`
    },
    {
      title: "5. Cookies and Tracking Technologies",
      icon: Cookie,
      content: `Our website uses cookies and similar technologies to enhance your experience:

Essential Cookies:
• Required for website functionality
• Session management and security
• Form submission and user preferences
• Shopping cart and payment processing

Analytics Cookies:
• Google Analytics for website performance
• User behavior and engagement tracking
• Page views and navigation patterns
• Device and browser information

Marketing Cookies:
• Social media integration and sharing
• Advertising performance measurement
• Retargeting and personalization
• Third-party marketing platforms

Cookie Management:
• You can control cookies through browser settings
• Most cookies can be disabled without affecting core functionality
• Some features may not work properly without certain cookies
• Contact us for assistance with cookie preferences`
    },
    {
      title: "6. Your Rights and Choices",
      icon: CheckCircle,
      content: `You have several rights regarding your personal information:

Access Rights:
• Request copies of your personal data
• Understand how your information is used
• Review data accuracy and completeness
• Receive information in a portable format

Control Rights:
• Update or correct your personal information
• Opt-out of marketing communications
• Withdraw consent where applicable
• Restrict processing in certain circumstances

Deletion Rights:
• Request deletion of your personal data
• Right to be forgotten (where legally applicable)
• Account closure and data removal
• Automatic deletion upon request

How to Exercise Rights:
• Contact us using the information provided below
• Specify which rights you wish to exercise
• Provide verification of your identity
• We will respond within 30 days of your request`
    },
    {
      title: "7. International Data Transfers",
      icon: Globe,
      content: `As a global service provider, we may transfer data internationally:

Transfer Safeguards:
• Adequate protection for all data transfers
• Standard contractual clauses where applicable
• Regular review of transfer mechanisms
• Compliance with applicable data protection laws

Data Locations:
• Primary servers located in secure data centers
• Backup systems in geographically diverse locations
• Cloud services with appropriate certifications
• Partner servers with adequate protection standards

Your Control:
• We will inform you of significant transfer changes
• You can object to transfers where legally permitted
• Alternative arrangements available upon request
• Regular review of transfer necessity and security`
    },
    {
      title: "8. Children's Privacy",
      icon: UserCheck,
      content: `We are committed to protecting children's privacy:

Age Restrictions:
• Our services are not intended for children under 13
• We do not knowingly collect data from children
• Parental consent required for users under 18
• Special protection for minors' personal information

If We Learn of Child Data:
• Immediate deletion of any unauthorized child data
• Notification to parents or guardians
• Review of our collection practices
• Enhanced verification procedures

Parents' Rights:
• Right to review any information about their child
• Request deletion of child's personal information
• Opt-out of further collection
• Contact us immediately with any concerns`
    },
    {
      title: "9. Changes to This Privacy Policy",
      icon: AlertCircle,
      content: `We may update this privacy policy periodically:

Notification of Changes:
• Email notification for material changes
• Website notice of policy updates
• Date of last revision clearly displayed
• Summary of significant modifications

Your Continued Use:
• Continued use constitutes acceptance of changes
• Right to opt-out if you disagree with updates
• Alternative arrangements for existing clients
• Clear explanation of new terms and implications

Version Control:
• Previous versions available upon request
• Change log maintained for transparency
• Regular review and update schedule
• Compliance with evolving legal requirements`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-600 to-accent-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div
              variants={itemVariants}
              className="flex justify-center mb-6"
            >
              <div className="bg-white/20 p-4 rounded-2xl">
                <Shield className="w-12 h-12" />
              </div>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-bold mb-6"
            >
              Privacy Policy
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl opacity-90 leading-relaxed mb-8"
            >
              Your privacy is important to us. This policy explains how we collect, 
              use, and protect your personal information.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left"
            >
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-300" />
                <h3 className="text-lg font-semibold">Our Commitment</h3>
              </div>
              <p className="text-white/90">
                Last updated: January 2024. We are committed to protecting your privacy 
                and ensuring transparent communication about our data practices.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {sections.map((section, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-100 p-3 rounded-lg flex-shrink-0">
                    <section.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      {section.title}
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="bg-primary-50 rounded-2xl p-8">
              <Shield className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Privacy Questions or Concerns?
              </h3>
              <p className="text-gray-700 mb-6">
                If you have questions about this privacy policy or how we handle your data, 
                please contact our privacy team. We're here to help and ensure your privacy rights are respected.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex items-center justify-center space-x-3 text-gray-700">
                  <Mail className="w-5 h-5 text-primary-600" />
                  <span>info@thevbgroups.com</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-700">
                  <Phone className="w-5 h-5 text-primary-600" />
                  <span>+91 08062181876</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Data Protection Officer</h4>
                <p className="text-sm text-gray-600">
                  For specific privacy concerns or to exercise your rights under applicable 
                  data protection laws, you can contact our Data Protection Officer directly 
                  at <span className="font-medium">info@thevbgroups.com</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage; 