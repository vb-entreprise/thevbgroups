/**
 * Terms of Service Page Component
 * 
 * Legal terms and conditions for VB Groups services
 * including IT solutions, marketing services, and general business terms.
 * 
 * @author VB Entreprise
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  FileText, 
  Scale,
  AlertTriangle,
  CheckCircle,
  Mail,
  Phone
} from 'lucide-react';

const TermsPage: React.FC = () => {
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
      title: "1. Acceptance of Terms",
      content: `By accessing and using VB Groups' website and services, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service ("Terms") govern your use of our website, services, and any related content or materials provided by VB Entreprise operating as VB Groups.

If you do not agree to abide by the above, please do not use this service. We reserve the right to update these terms at any time without prior notice.`
    },
    {
      title: "2. Service Description",
      content: `VB Groups provides comprehensive IT and digital marketing services including but not limited to:
      
• Web Development and Design
• Mobile Application Development  
• Digital Marketing and SEO Services
• CRM/ERP Solutions
• AI Integration and Automation
• Social Media Management
• Content Creation and Strategy
• Consulting Services

All services are provided subject to availability and our professional capabilities.`
    },
    {
      title: "3. Client Responsibilities",
      content: `As a client, you agree to:

• Provide accurate and complete information required for service delivery
• Respond to our communications in a timely manner
• Provide necessary access credentials and permissions when required
• Review and approve deliverables within agreed timeframes
• Make payments according to agreed terms and schedules
• Respect intellectual property rights of all parties
• Use our services in compliance with applicable laws and regulations`
    },
    {
      title: "4. Payment Terms",
      content: `Payment terms are as follows:

• Project payments are due according to the payment schedule outlined in individual contracts
• Late payments may incur additional fees as specified in your agreement
• All prices are quoted in the currency specified in your contract
• Refunds are subject to our refund policy and contract terms
• We reserve the right to suspend services for non-payment
• Payment disputes must be raised within 30 days of invoice date`
    },
    {
      title: "5. Intellectual Property Rights",
      content: `Intellectual property ownership is defined as follows:

• Custom code and designs created specifically for clients become client property upon full payment
• VB Groups retains rights to our proprietary methodologies, frameworks, and tools
• Third-party licenses and software remain property of their respective owners
• Clients grant us permission to showcase completed work in our portfolio (with prior approval)
• Any pre-existing IP brought by either party remains with the original owner`
    },
    {
      title: "6. Confidentiality",
      content: `We are committed to protecting your confidential information:

• All client information is treated as strictly confidential
• We implement appropriate security measures to protect data
• Non-disclosure agreements may be executed for sensitive projects
• We do not share client information with third parties without explicit consent
• Our team members are bound by confidentiality agreements
• Data retention policies comply with applicable privacy laws`
    },
    {
      title: "7. Service Level Agreement",
      content: `Our service commitments include:

• Business hours support: Monday to Friday, 9 AM to 6 PM IST
• Response time: Within 24 hours for general inquiries
• Emergency support available for critical issues (additional charges may apply)
• Project timelines as agreed in individual contracts
• Regular progress updates and transparent communication
• Quality assurance and testing procedures for all deliverables`
    },
    {
      title: "8. Limitation of Liability",
      content: `Our liability limitations are as follows:

• VB Groups' total liability shall not exceed the total amount paid by the client for the specific service
• We are not liable for indirect, incidental, or consequential damages
• We are not responsible for losses due to factors beyond our reasonable control
• Clients are responsible for maintaining backups of their data
• We recommend appropriate insurance coverage for your digital assets
• Force majeure events may affect service delivery without liability`
    },
    {
      title: "9. Termination",
      content: `Either party may terminate services under these conditions:

• With 30 days written notice for ongoing services
• Immediately for material breach of contract
• For non-payment after appropriate notice period
• Upon completion of project-based work
• Upon mutual agreement of both parties
• Termination does not relieve obligations for work already performed`
    },
    {
      title: "10. Governing Law",
      content: `These terms are governed by:

• Laws of India and the State of Gujarat
• Disputes shall be resolved through arbitration in Gujarat, India
• English language version of these terms shall prevail in case of conflicts
• If any provision is found unenforceable, the remainder shall remain in effect
• These terms constitute the entire agreement between parties
• Modifications must be made in writing and signed by both parties`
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
                <Scale className="w-12 h-12" />
              </div>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-bold mb-6"
            >
              Terms of Service
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl opacity-90 leading-relaxed mb-8"
            >
              Please read these terms carefully before using our services. 
              These terms govern your relationship with VB Groups.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left"
            >
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-300" />
                <h3 className="text-lg font-semibold">Important Notice</h3>
              </div>
              <p className="text-white/90">
                Last updated: January 2024. By using our services, you agree to these terms. 
                We recommend consulting with legal counsel if you have questions about these terms.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Terms Content */}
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
                    <FileText className="w-6 h-6 text-primary-600" />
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
                Questions About These Terms?
              </h3>
              <p className="text-gray-700 mb-6">
                If you have any questions about these Terms of Service, please don't hesitate to contact us. 
                Our legal team is available to clarify any provisions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-center space-x-3 text-gray-700">
                  <Mail className="w-5 h-5 text-primary-600" />
                  <span>info@thevbgroups.com</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-700">
                  <Phone className="w-5 h-5 text-primary-600" />
                  <span>+91 08062181876</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage; 