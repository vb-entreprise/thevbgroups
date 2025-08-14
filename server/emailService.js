require('dotenv').config();
const nodemailer = require('nodemailer');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Setup logging
const logFile = path.join(__dirname, 'emailService.log');
const log = (message) => {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${message}\n`;
  fs.appendFileSync(logFile, logMessage);
  console.log(message);
};

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['https://thevbgroups.com', 'http://localhost:3000', 'http://localhost:5173'],
  methods: ['POST'],
  credentials: true
}));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Use different directories for different file types
    let uploadDir;
    if (file.fieldname === 'idProof' || file.fieldname === 'addressProof') {
      uploadDir = path.join(__dirname, 'uploads', 'partner-docs');
    } else {
      uploadDir = path.join(__dirname, 'uploads', 'cv');
    }
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const originalExt = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + originalExt);
  }
});

  const upload = multer({
    storage: storage,
    limits: {
      fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedTypes = [
        'application/pdf', 
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid file type. Only PDF, DOC, and DOCX files are allowed.'));
      }
    }
  });

// Create nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Verify transporter
transporter.verify()
  .then(() => {
    log('SMTP connection verified successfully');
  })
  .catch(error => {
    log('SMTP connection verification failed: ' + error.message);
  });

// Email templates with professional styling
const emailTemplates = {
  contactForm: (data) => ({
    subject: `🔔 New Contact Form Submission - ${data.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #e2e8f0; margin: 10px 0 0 0; font-size: 16px;">New Contact Form Submission</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #f1f5f9; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #1e293b; margin: 0 0 15px 0; font-size: 20px;">New Contact Request</h2>
              <p style="color: #64748b; margin: 0; font-size: 14px;">A potential client has submitted a contact form on your website.</p>
            </div>

            <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              
              <!-- Client Information -->
              <div style="background-color: #f8fafc; padding: 20px; border-bottom: 1px solid #e2e8f0;">
                <h3 style="color: #1e293b; margin: 0 0 15px 0; font-size: 18px; display: flex; align-items: center;">
                  👤 Client Information
                </h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; width: 30%; color: #64748b; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; color: #1e293b; font-size: 14px;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9;">
                      <a href="mailto:${data.email}" style="color: #667eea; text-decoration: none; font-size: 14px;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Company:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; color: #1e293b; font-size: 14px;">${data.company || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #64748b; font-weight: 600; font-size: 14px;">Service:</td>
                    <td style="padding: 12px 0; color: #1e293b; font-size: 14px;">
                      <span style="background-color: #eff6ff; color: #1d4ed8; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.service || 'Not specified'}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Message Section -->
            <div style="margin-top: 30px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #f8fafc; padding: 20px; border-bottom: 1px solid #e2e8f0;">
                <h3 style="color: #1e293b; margin: 0; font-size: 18px;">💬 Message</h3>
              </div>
              <div style="padding: 25px;">
                <p style="color: #374151; line-height: 1.6; margin: 0; font-size: 14px; white-space: pre-wrap;">${data.message}</p>
              </div>
            </div>

            <!-- Call to Action -->
            <div style="text-align: center; margin-top: 40px;">
              <a href="mailto:${data.email}" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);">
                Reply to ${data.name}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; margin: 0; font-size: 12px;">
              This email was sent from the VB Groups contact form<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  partnerForm: (data) => ({
    subject: `🤝 New Partnership Request - ${data.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Partnership Request</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #a7f3d0; margin: 10px 0 0 0; font-size: 16px;">Partnership Program</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #065f46; margin: 0 0 15px 0; font-size: 20px;">🚀 New Partnership Application</h2>
              <p style="color: #047857; margin: 0; font-size: 14px;">Someone is interested in joining your partnership program!</p>
            </div>

            <!-- Partner Information -->
            <div style="background-color: #ffffff; border: 1px solid #d1fae5; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0fdf4; padding: 20px; border-bottom: 1px solid #d1fae5;">
                <h3 style="color: #065f46; margin: 0; font-size: 18px;">📋 Partner Details</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; width: 30%; color: #047857; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #065f46; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #047857; font-weight: 600; font-size: 14px;">Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4;">
                      <a href="tel:${data.phone}" style="color: #10b981; text-decoration: none; font-size: 14px; font-weight: 500;">${data.phone}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #047857; font-weight: 600; font-size: 14px;">Company:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #065f46; font-size: 14px;">${data.company}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #047857; font-weight: 600; font-size: 14px;">Occupation:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0fdf4; color: #065f46; font-size: 14px;">${data.occupation}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #047857; font-weight: 600; font-size: 14px;">Interest:</td>
                    <td style="padding: 12px 0; color: #065f46; font-size: 14px;">
                      <span style="background-color: #dcfce7; color: #166534; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.service}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Message -->
            <div style="background-color: #ffffff; border: 1px solid #d1fae5; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #f0fdf4; padding: 20px; border-bottom: 1px solid #d1fae5;">
                <h3 style="color: #065f46; margin: 0; font-size: 18px;">💬 Message</h3>
              </div>
              <div style="padding: 25px;">
                <p style="color: #374151; line-height: 1.6; margin: 0; font-size: 14px; white-space: pre-wrap;">${data.message}</p>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 40px;">
              <a href="tel:${data.phone}" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
                📞 Call ${data.name}
              </a>
              <a href="mailto:${data.email || ''}" style="background: #ffffff; color: #10b981; padding: 15px 25px; text-decoration: none; border: 2px solid #10b981; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                ✉️ Send Email
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f0fdf4; padding: 30px; text-align: center; border-top: 1px solid #d1fae5;">
            <p style="color: #047857; margin: 0; font-size: 12px;">
              Partnership Program Application<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  partnerApplication: (data) => ({
    subject: `🤝 Comprehensive Partnership Application - ${data.fullName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Comprehensive Partnership Application</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 700px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #1E4BF2 0%, #0977FF 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #A9C9FF; margin: 10px 0 0 0; font-size: 16px;">Comprehensive Partnership Application</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #e0f2fe; border-left: 4px solid #1E4BF2; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #0c4a6e; margin: 0 0 15px 0; font-size: 20px;">🚀 New Comprehensive Partnership Application</h2>
              <p style="color: #0369a1; margin: 0; font-size: 14px;">A detailed partnership application has been submitted!</p>
            </div>

            <!-- Personal Details Section -->
            <div style="background-color: #ffffff; border: 1px solid #bae6fd; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0f9ff; padding: 20px; border-bottom: 1px solid #bae6fd;">
                <h3 style="color: #0c4a6e; margin: 0; font-size: 18px;">👤 Personal Details</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; width: 35%; color: #0369a1; font-weight: 600; font-size: 14px;">Full Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px; font-weight: 600;">${data.fullName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff;">
                      <a href="mailto:${data.email}" style="color: #1E4BF2; text-decoration: none; font-size: 14px; font-weight: 500;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Mobile/WhatsApp:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff;">
                      <a href="tel:${data.mobile}" style="color: #1E4BF2; text-decoration: none; font-size: 14px; font-weight: 500;">${data.mobile}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Alternate Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.alternatePhone || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Location:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.city}, ${data.state}, ${data.country}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #0369a1; font-weight: 600; font-size: 14px;">Date of Birth:</td>
                    <td style="padding: 12px 0; color: #0c4a6e; font-size: 14px;">${data.dateOfBirth || 'Not provided'}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Professional Profile Section -->
            <div style="background-color: #ffffff; border: 1px solid #bae6fd; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0f9ff; padding: 20px; border-bottom: 1px solid #bae6fd;">
                <h3 style="color: #0c4a6e; margin: 0; font-size: 18px;">💼 Professional Profile</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; width: 35%; color: #0369a1; font-weight: 600; font-size: 14px;">Current Role:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.currentOccupation}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Experience:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.yearsOfExperience} years</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Primary Industry:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.primaryIndustry}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #0369a1; font-weight: 600; font-size: 14px;">Skills/Services:</td>
                    <td style="padding: 12px 0; color: #0c4a6e; font-size: 14px;">${data.skillsServices}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Partnership Intent Section -->
            <div style="background-color: #ffffff; border: 1px solid #bae6fd; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0f9ff; padding: 20px; border-bottom: 1px solid #bae6fd;">
                <h3 style="color: #0c4a6e; margin: 0; font-size: 18px;">🤝 Partnership Intent</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; width: 35%; color: #0369a1; font-weight: 600; font-size: 14px;">Areas to Promote:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.areasToPromote}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Working Model:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">
                      <span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.workingModel}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Estimated Leads:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.estimatedLeads || 'Not specified'} per month</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #0369a1; font-weight: 600; font-size: 14px;">How Did You Hear:</td>
                    <td style="padding: 12px 0; color: #0c4a6e; font-size: 14px;">${data.howDidYouHear}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Payment & Communication Section -->
            <div style="background-color: #ffffff; border: 1px solid #bae6fd; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0f9ff; padding: 20px; border-bottom: 1px solid #bae6fd;">
                <h3 style="color: #0c4a6e; margin: 0; font-size: 18px;">💳 Payment & Communication</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; width: 35%; color: #0369a1; font-weight: 600; font-size: 14px;">Payment Method:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.paymentMethod}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Communication:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.communicationChannel}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Preferred Language:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">${data.preferredLanguage || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #0369a1; font-weight: 600; font-size: 14px;">Bank/UPI Details:</td>
                    <td style="padding: 12px 0; color: #0c4a6e; font-size: 14px;">${data.bankDetails || 'Not provided'}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Agreements Section -->
            <div style="background-color: #ffffff; border: 1px solid #bae6fd; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f0f9ff; padding: 20px; border-bottom: 1px solid #bae6fd;">
                <h3 style="color: #0c4a6e; margin: 0; font-size: 18px;">✅ Agreements & Consent</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; width: 35%; color: #0369a1; font-weight: 600; font-size: 14px;">Terms Accepted:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">
                      <span style="background-color: ${data.termsAccepted === 'true' ? '#dcfce7' : '#fef2f2'}; color: ${data.termsAccepted === 'true' ? '#166534' : '#dc2626'}; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.termsAccepted === 'true' ? '✓ Accepted' : '✗ Not Accepted'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Privacy Accepted:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">
                      <span style="background-color: ${data.privacyAccepted === 'true' ? '#dcfce7' : '#fef2f2'}; color: ${data.privacyAccepted === 'true' ? '#166534' : '#dc2626'}; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.privacyAccepted === 'true' ? '✓ Accepted' : '✗ Not Accepted'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0369a1; font-weight: 600; font-size: 14px;">Marketing Opt-in:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f0f9ff; color: #0c4a6e; font-size: 14px;">
                      <span style="background-color: ${data.marketingOptIn === 'true' ? '#dcfce7' : '#fef2f2'}; color: ${data.marketingOptIn === 'true' ? '#166534' : '#dc2626'}; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.marketingOptIn === 'true' ? '✓ Opted In' : '✗ Not Opted In'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #0369a1; font-weight: 600; font-size: 14px;">Digital Signature:</td>
                    <td style="padding: 12px 0; color: #0c4a6e; font-size: 14px; font-style: italic;">"${data.digitalSignature}"</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 40px;">
              <a href="tel:${data.mobile}" style="background: linear-gradient(135deg, #1E4BF2 0%, #0977FF 100%); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(30, 75, 242, 0.3);">
                📞 Call ${data.fullName}
              </a>
              <a href="mailto:${data.email}" style="background: #ffffff; color: #1E4BF2; padding: 15px 25px; text-decoration: none; border: 2px solid #1E4BF2; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                ✉️ Send Email
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f0f9ff; padding: 30px; text-align: center; border-top: 1px solid #bae6fd;">
            <p style="color: #0369a1; margin: 0; font-size: 12px;">
              Comprehensive Partnership Application<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  welcomeForm: (data) => ({
    subject: `🎯 New Project Inquiry - ${data.name} (${data.service || 'General'})`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Project Inquiry</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #fed7aa; margin: 10px 0 0 0; font-size: 16px;">New Project Inquiry</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #fffbeb; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #92400e; margin: 0 0 15px 0; font-size: 20px;">🚀 Potential Project Lead</h2>
              <p style="color: #b45309; margin: 0; font-size: 14px;">A client has submitted a detailed project inquiry through your welcome page.</p>
            </div>

            <!-- Client Details -->
            <div style="background-color: #ffffff; border: 1px solid #fed7aa; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #fffbeb; padding: 20px; border-bottom: 1px solid #fed7aa;">
                <h3 style="color: #92400e; margin: 0; font-size: 18px;">👤 Client Information</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; width: 30%; color: #b45309; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #b45309; font-weight: 600; font-size: 14px;">Company:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px;">${data.company || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #b45309; font-weight: 600; font-size: 14px;">Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb;">
                      <a href="tel:${data.phone}" style="color: #f59e0b; text-decoration: none; font-size: 14px; font-weight: 500;">${data.phone || 'Not provided'}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #b45309; font-weight: 600; font-size: 14px;">Website:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb;">
                      ${data.website ? `<a href="${data.website}" style="color: #f59e0b; text-decoration: none; font-size: 14px;">${data.website}</a>` : 'Not provided'}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #b45309; font-weight: 600; font-size: 14px;">Budget:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px;">
                      <span style="background-color: #fef3c7; color: #92400e; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.budget || 'Let\'s Discuss'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #b45309; font-weight: 600; font-size: 14px;">Service:</td>
                    <td style="padding: 12px 0; color: #92400e; font-size: 14px;">
                      <span style="background-color: #fef3c7; color: #92400e; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.service || 'Not specified'}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Additional Details -->
            ${data.howFoundUs || data.referenceName ? `
            <div style="background-color: #ffffff; border: 1px solid #fed7aa; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #fffbeb; padding: 20px; border-bottom: 1px solid #fed7aa;">
                <h3 style="color: #92400e; margin: 0; font-size: 18px;">📊 Additional Details</h3>
              </div>
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  ${data.howFoundUs ? `
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; width: 30%; color: #b45309; font-weight: 600; font-size: 14px;">How found us:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px;">${data.howFoundUs}</td>
                  </tr>
                  ` : ''}
                  ${data.referenceName ? `
                  <tr>
                    <td style="padding: 12px 0; color: #b45309; font-weight: 600; font-size: 14px;">Reference:</td>
                    <td style="padding: 12px 0; color: #92400e; font-size: 14px;">${data.referenceName}</td>
                  </tr>
                  ` : ''}
                </table>
              </div>
            </div>
            ` : ''}

            <!-- Project Requirements -->
            <div style="background-color: #ffffff; border: 1px solid #fed7aa; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #fffbeb; padding: 20px; border-bottom: 1px solid #fed7aa;">
                <h3 style="color: #92400e; margin: 0; font-size: 18px;">📝 Project Requirements</h3>
              </div>
              <div style="padding: 25px;">
                <p style="color: #374151; line-height: 1.6; margin: 0; font-size: 14px; white-space: pre-wrap;">${data.message}</p>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 40px;">
              ${data.phone ? `
              <a href="tel:${data.phone}" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
                📞 Call ${data.name}
              </a>
              ` : ''}
              <a href="mailto:${data.email || ''}" style="background: #ffffff; color: #f59e0b; padding: 15px 25px; text-decoration: none; border: 2px solid #f59e0b; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                ✉️ Send Proposal
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #fffbeb; padding: 30px; text-align: center; border-top: 1px solid #fed7aa;">
            <p style="color: #b45309; margin: 0; font-size: 12px;">
              Project Inquiry from VB Groups Welcome Page<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  jobApplication: (data) => ({
    subject: `👔 New Job Application - ${data.name} for ${data.jobTitle}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Job Application</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #bfdbfe; margin: 10px 0 0 0; font-size: 16px;">New Job Application</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #1e40af; margin: 0 0 15px 0; font-size: 20px;">New Application Received</h2>
              <p style="color: #1d4ed8; margin: 0; font-size: 14px;">A candidate has applied for the position of ${data.jobTitle}</p>
            </div>

            <!-- Applicant Information -->
            <div style="background-color: #ffffff; border: 1px solid #bfdbfe; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #eff6ff; padding: 20px; border-bottom: 1px solid #bfdbfe;">
                <h3 style="color: #1e40af; margin: 0; font-size: 18px;">👤 Applicant Details</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; width: 30%; color: #1d4ed8; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1e40af; font-size: 14px;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff;">
                      <a href="tel:${data.number}" style="color: #3b82f6; text-decoration: none; font-size: 14px;">${data.number}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff;">
                      <a href="mailto:${data.email}" style="color: #3b82f6; text-decoration: none; font-size: 14px;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Location:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1e40af; font-size: 14px;">${data.location}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #1d4ed8; font-weight: 600; font-size: 14px;">Benefits:</td>
                    <td style="padding: 12px 0; color: #1e40af; font-size: 14px;">
                      <span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.willingToWork === 'yes' ? 'Willing to work with benefits' : 'Not willing to work with benefits'}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 40px;">
              <a href="tel:${data.number}" style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                📞 Call Candidate
              </a>
              <a href="mailto:${data.email}" style="background: #ffffff; color: #3b82f6; padding: 15px 25px; text-decoration: none; border: 2px solid #3b82f6; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                ✉️ Send Email
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #eff6ff; padding: 30px; text-align: center; border-top: 1px solid #bfdbfe;">
            <p style="color: #1d4ed8; margin: 0; font-size: 12px;">
              Job Application from VB Groups Careers Page<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  quoteForm: (data) => ({
    subject: `💰 New Quote Request - ${data.name} (${data.projectType})`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Quote Request</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #a7f3d0; margin: 10px 0 0 0; font-size: 16px;">New Quote Request</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #065f46; margin: 0 0 15px 0; font-size: 20px;">💰 High-Value Lead Alert</h2>
              <p style="color: #047857; margin: 0; font-size: 14px;">A potential client has requested a quote for ${data.projectType} with budget: ${data.budget}</p>
            </div>

            <!-- Client Details -->
            <div style="background-color: #ffffff; border: 1px solid #a7f3d0; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #ecfdf5; padding: 20px; border-bottom: 1px solid #a7f3d0;">
                <h3 style="color: #065f46; margin: 0; font-size: 18px;">👤 Client Information</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5; width: 30%; color: #047857; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5; color: #065f46; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5; color: #047857; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5;">
                      <a href="mailto:${data.email}" style="color: #10b981; text-decoration: none; font-size: 14px; font-weight: 600;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5; color: #047857; font-weight: 600; font-size: 14px;">Project Type:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #ecfdf5;">
                      <span style="background-color: #d1fae5; color: #065f46; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 600;">
                        ${data.projectType}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #047857; font-weight: 600; font-size: 14px;">Budget Range:</td>
                    <td style="padding: 12px 0;">
                      <span style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; padding: 8px 16px; border-radius: 8px; font-size: 14px; font-weight: 600; display: inline-block;">
                        💰 ${data.budget}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Urgency Notice -->
            <div style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 25px;">
              <h3 style="color: #ffffff; margin: 0 0 10px 0; font-size: 16px;">⚡ Quick Response Recommended</h3>
              <p style="color: #fef3c7; margin: 0; font-size: 14px;">Leads with specified budgets have 3x higher conversion rates when contacted within 2 hours.</p>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 30px;">
              <a href="mailto:${data.email}?subject=Quote for ${data.projectType}&body=Hi ${data.name},%0D%0A%0D%0AThank you for your interest in our ${data.projectType} service. I'd love to discuss your project requirements and provide you with a detailed quote.%0D%0A%0D%0AWhen would be a good time for a brief call to understand your needs better?%0D%0A%0D%0ABest regards,%0D%0AVB Groups Team" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
                📧 Send Quote
              </a>
              <a href="https://wa.me/919108062181876?text=Hi ${data.name}, thanks for your quote request for ${data.projectType}. I'd like to discuss your requirements." style="background: #25d366; color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                💬 WhatsApp
              </a>
            </div>

            <!-- Lead Score -->
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 12px; margin-top: 25px;">
              <h4 style="color: #374151; margin: 0 0 15px 0; font-size: 14px; text-align: center;">📊 Lead Quality Score</h4>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="color: #6b7280; font-size: 13px;">Budget Specified:</span>
                <span style="background-color: #10b981; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">HIGH</span>
              </div>
              <div style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                <span style="color: #6b7280; font-size: 13px;">Service Selected:</span>
                <span style="background-color: #f59e0b; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">QUALIFIED</span>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #ecfdf5; padding: 30px; text-align: center; border-top: 1px solid #a7f3d0;">
            <p style="color: #047857; margin: 0; font-size: 12px;">
              Quote Request from VB Groups Homepage<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  packageInquiry: (data) => ({
    subject: `📦 New Package Inquiry - ${data.name} (${data.packageName})`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Package Inquiry</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #fef3c7; margin: 10px 0 0 0; font-size: 16px;">New Package Inquiry</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #fffbeb; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #92400e; margin: 0 0 15px 0; font-size: 20px;">📦 Package Interest Alert</h2>
              <p style="color: #a16207; margin: 0; font-size: 14px;">A potential client is interested in the ${data.packageName} package</p>
            </div>

            <!-- Client Details -->
            <div style="background-color: #ffffff; border: 1px solid #fed7aa; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #fffbeb; padding: 20px; border-bottom: 1px solid #fed7aa;">
                <h3 style="color: #92400e; margin: 0; font-size: 18px;">👤 Client Information</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; width: 30%; color: #a16207; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #a16207; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb;">
                      <a href="mailto:${data.email}" style="color: #f59e0b; text-decoration: none; font-size: 14px; font-weight: 600;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #a16207; font-weight: 600; font-size: 14px;">Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb;">
                      <a href="tel:${data.phone}" style="color: #f59e0b; text-decoration: none; font-size: 14px; font-weight: 600;">${data.phone}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #a16207; font-weight: 600; font-size: 14px;">WhatsApp:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb;">
                      ${data.whatsapp ? `<a href="https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}" style="color: #25d366; text-decoration: none; font-size: 14px; font-weight: 600;">${data.whatsapp}</a>` : 'Not provided'}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #a16207; font-weight: 600; font-size: 14px;">Business:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #fffbeb; color: #92400e; font-size: 14px; font-weight: 600;">${data.business}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #a16207; font-weight: 600; font-size: 14px;">Package:</td>
                    <td style="padding: 12px 0;">
                      <span style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #ffffff; padding: 8px 16px; border-radius: 8px; font-size: 14px; font-weight: 600; display: inline-block;">
                        📦 ${data.packageName}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Urgency Notice -->
            <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 25px;">
              <h3 style="color: #ffffff; margin: 0 0 10px 0; font-size: 16px;">⚡ High-Value Package Lead</h3>
              <p style="color: #a7f3d0; margin: 0; font-size: 14px;">Package inquiries have 5x higher conversion rates when contacted within 1 hour.</p>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 30px;">
              <a href="mailto:${data.email}?subject=Details about ${data.packageName}&body=Hi ${data.name},%0D%0A%0D%0AThank you for your interest in our ${data.packageName} package! I'd love to provide you with detailed information about this package and answer any questions you may have.%0D%0A%0D%0AWhen would be a good time for a brief call to discuss your requirements?%0D%0A%0D%0ABest regards,%0D%0AVB Groups Team" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
                📧 Send Details
              </a>
              <a href="https://wa.me/919108062181876?text=Hi ${data.name}, thanks for your interest in ${data.packageName}. I'd like to discuss the package details." style="background: #25d366; color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                💬 WhatsApp
              </a>
            </div>

            <!-- Lead Score -->
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 12px; margin-top: 25px;">
              <h4 style="color: #374151; margin: 0 0 15px 0; font-size: 14px; text-align: center;">📊 Lead Quality Score</h4>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="color: #6b7280; font-size: 13px;">Package Interest:</span>
                <span style="background-color: #f59e0b; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">HIGH</span>
              </div>
              <div style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                <span style="color: #6b7280; font-size: 13px;">Contact Info:</span>
                <span style="background-color: #10b981; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">COMPLETE</span>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #fffbeb; padding: 30px; text-align: center; border-top: 1px solid #fed7aa;">
            <p style="color: #a16207; margin: 0; font-size: 12px;">
              Package Inquiry from VB Groups Homepage<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  chatbotLead: (data) => ({
    subject: `🤖 New Chatbot Lead - ${data.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Chatbot Lead</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #e2e8f0; margin: 10px 0 0 0; font-size: 16px;">AI Chatbot Lead</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #f1f5f9; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #1e293b; margin: 0 0 15px 0; font-size: 20px;">🤖 New AI Chatbot Lead</h2>
              <p style="color: #64748b; margin: 0; font-size: 14px;">A potential client has interacted with our AI chatbot and provided their details.</p>
            </div>

            <!-- Lead Information -->
            <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f8fafc; padding: 20px; border-bottom: 1px solid #e2e8f0;">
                <h3 style="color: #1e293b; margin: 0; font-size: 18px;">👤 Lead Details</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; width: 30%; color: #64748b; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; color: #1e293b; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #64748b; font-weight: 600; font-size: 14px;">Message:</td>
                    <td style="padding: 12px 0; color: #1e293b; font-size: 14px;">${data.message || 'No message provided'}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- AI Chatbot Notice -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 25px;">
              <h3 style="color: #ffffff; margin: 0 0 10px 0; font-size: 16px;">🤖 AI-Powered Lead Generation</h3>
              <p style="color: #e2e8f0; margin: 0; font-size: 14px;">This lead was captured through our intelligent chatbot system.</p>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 30px;">
              <a href="mailto:${data.email || 'thevbgroups@gmail.com'}?subject=Follow up on chatbot inquiry&body=Hi ${data.name},%0D%0A%0D%0AThank you for your interest in VB Groups. I noticed you interacted with our AI chatbot and would love to discuss your needs further.%0D%0A%0D%0AWhen would be a good time for a brief call?%0D%0A%0D%0ABest regards,%0D%0AVB Groups Team" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);">
                📧 Follow Up
              </a>
              <a href="https://wa.me/919108062181876?text=Hi ${data.name}, thanks for your chatbot inquiry. I'd like to discuss your requirements." style="background: #25d366; color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                💬 WhatsApp
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; margin: 0; font-size: 12px;">
              AI Chatbot Lead from VB Groups Website<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  jobApplication: (data) => ({
    subject: `💼 New Job Application - ${data.name} (${data.jobTitle})`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Job Application</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">VB Groups</h1>
            <p style="color: #bfdbfe; margin: 10px 0 0 0; font-size: 16px;">New Job Application</p>
          </div>

          <!-- Content -->
          <div style="padding: 40px 30px;">
            <div style="background-color: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; margin-bottom: 30px; border-radius: 0 8px 8px 0;">
              <h2 style="color: #1e40af; margin: 0 0 15px 0; font-size: 20px;">💼 New Job Application Received</h2>
              <p style="color: #1d4ed8; margin: 0; font-size: 14px;">A candidate has submitted an application for ${data.jobTitle} position.</p>
            </div>

            <!-- Applicant Information -->
            <div style="background-color: #ffffff; border: 1px solid #dbeafe; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f8fafc; padding: 20px; border-bottom: 1px solid #dbeafe;">
                <h3 style="color: #1e40af; margin: 0; font-size: 18px;">👤 Applicant Details</h3>
              </div>
              
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; width: 30%; color: #1d4ed8; font-weight: 600; font-size: 14px;">Name:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1e40af; font-size: 14px; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Email:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff;">
                      <a href="mailto:${data.email}" style="color: #3b82f6; text-decoration: none; font-size: 14px; font-weight: 500;">${data.email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Phone:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff;">
                      <a href="tel:${data.number}" style="color: #3b82f6; text-decoration: none; font-size: 14px; font-weight: 500;">${data.number || 'Not provided'}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1d4ed8; font-weight: 600; font-size: 14px;">Location:</td>
                    <td style="padding: 12px 0; border-bottom: 1px solid #eff6ff; color: #1e40af; font-size: 14px;">${data.location}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 0; color: #1d4ed8; font-weight: 600; font-size: 14px;">Position:</td>
                    <td style="padding: 12px 0; color: #1e40af; font-size: 14px;">
                      <span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.jobTitle}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Additional Information -->
            <div style="background-color: #ffffff; border: 1px solid #dbeafe; border-radius: 12px; overflow: hidden; margin-bottom: 25px;">
              <div style="background-color: #f8fafc; padding: 20px; border-bottom: 1px solid #dbeafe;">
                <h3 style="color: #1e40af; margin: 0; font-size: 18px;">📋 Additional Details</h3>
              </div>
              <div style="padding: 25px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 12px 0; color: #1d4ed8; font-weight: 600; font-size: 14px;">Willing to work with benefits:</td>
                    <td style="padding: 12px 0; color: #1e40af; font-size: 14px;">
                      <span style="background-color: ${data.willingToWork === 'yes' ? '#dcfce7' : '#fef2f2'}; color: ${data.willingToWork === 'yes' ? '#166534' : '#dc2626'}; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 500;">
                        ${data.willingToWork === 'yes' ? 'Yes' : 'No'}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="text-align: center; margin-top: 40px;">
              <a href="mailto:${data.email}?subject=Application for ${data.jobTitle} position&body=Hi ${data.name},%0D%0A%0D%0AThank you for your application for the ${data.jobTitle} position at VB Groups.%0D%0A%0D%0AOur HR team will review your application and get back to you within 3-5 business days.%0D%0A%0D%0ABest regards,%0D%0AVB Groups HR Team" style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; margin: 0 10px 10px 0; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                📧 Contact Applicant
              </a>
              ${data.number ? `
              <a href="tel:${data.number}" style="background: #10b981; color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; display: inline-block; margin: 0 10px 10px 0;">
                📞 Call ${data.name}
              </a>
              ` : ''}
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #eff6ff; padding: 30px; text-align: center; border-top: 1px solid #dbeafe;">
            <p style="color: #1d4ed8; margin: 0; font-size: 12px;">
              Job Application from VB Groups Careers Page<br>
              <strong>Received:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        </div>
      </body>
      </html>
    `
  })
};

// Send email function
const sendEmail = async (template, data, attachments = []) => {
  try {
    log('Attempting to send email with data: ' + JSON.stringify(data));
    const emailContent = emailTemplates[template](data);
    
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.NOTIFICATION_EMAIL,
      subject: emailContent.subject,
      html: emailContent.html,
      attachments
    };

    log('Mail options configured: ' + JSON.stringify(mailOptions));

    const info = await transporter.sendMail(mailOptions);
    log('Email sent successfully: ' + JSON.stringify({
      messageId: info.messageId,
      response: info.response
    }));
    return { success: true, messageId: info.messageId };
  } catch (error) {
    log('Detailed error sending email: ' + JSON.stringify({
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode,
      stack: error.stack
    }));
    return { success: false, error: error.message };
  }
};

// API Routes
app.post('/api/contact-form', async (req, res) => {
  try {
    log('Received contact form submission: ' + JSON.stringify(req.body));
    const result = await sendEmail('contactForm', req.body);
    log('Contact form result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in contact form route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/partner-form', async (req, res) => {
  try {
    log('Received partner form submission: ' + JSON.stringify(req.body));
    const result = await sendEmail('partnerForm', req.body);
    log('Partner form result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in partner form route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/partner-application', upload.fields([
  { name: 'idProof', maxCount: 1 },
  { name: 'addressProof', maxCount: 1 }
]), async (req, res) => {
  try {
    log('Received comprehensive partner application: ' + JSON.stringify(req.body));
    
    // Validate required fields
    const requiredFields = [
      'fullName', 'email', 'mobile', 'city', 'state', 'country',
      'currentOccupation', 'yearsOfExperience', 'primaryIndustry', 'skillsServices',
      'areasToPromote', 'workingModel', 'howDidYouHear',
      'paymentMethod', 'communicationChannel', 'termsAccepted', 'privacyAccepted', 'digitalSignature'
    ];
    
    const missingFields = requiredFields.filter(field => !req.body[field]);
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    // Prepare attachments if files were uploaded
    const attachments = [];
    if (req.files) {
      if (req.files.idProof) {
        const file = req.files.idProof[0];
        const originalExt = path.extname(file.originalname);
        attachments.push({
          filename: `ID_Proof_${req.body.fullName}_${Date.now()}${originalExt}`,
          path: file.path
        });
      }
      if (req.files.addressProof) {
        const file = req.files.addressProof[0];
        const originalExt = path.extname(file.originalname);
        attachments.push({
          filename: `Address_Proof_${req.body.fullName}_${Date.now()}${originalExt}`,
          path: file.path
        });
      }
    }

    const result = await sendEmail('partnerApplication', req.body, attachments);
    log('Partner application result: ' + JSON.stringify(result));

    // Clean up uploaded files after sending
    if (req.files) {
      Object.values(req.files).flat().forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) log('Error deleting file: ' + err.message);
        });
      });
    }

    res.json(result);
  } catch (error) {
    log('Error in partner application route: ' + error.message);
    // Clean up uploaded files if there was an error
    if (req.files) {
      Object.values(req.files).flat().forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) log('Error deleting file: ' + err.message);
        });
      });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/welcome-form', async (req, res) => {
  try {
    log('Received welcome form submission: ' + JSON.stringify(req.body));
    const result = await sendEmail('welcomeForm', req.body);
    log('Welcome form result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in welcome form route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/quote-form', async (req, res) => {
  try {
    log('Received quote form submission: ' + JSON.stringify(req.body));
    const result = await sendEmail('quoteForm', req.body);
    log('Quote form result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in quote form route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/package-inquiry', async (req, res) => {
  try {
    log('Received package inquiry submission: ' + JSON.stringify(req.body));
    const result = await sendEmail('packageInquiry', req.body);
    log('Package inquiry result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in package inquiry route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/job-application', upload.single('cv'), async (req, res) => {
  try {
    log('Received job application: ' + JSON.stringify(req.body));
    if (req.file) {
      log('Received CV file: ' + JSON.stringify(req.file));
    }
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'location', 'willingToWork', 'jobTitle'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    if (missingFields.length > 0) {
      res.status(400).json({ 
        success: false, 
        error: `Missing required fields: ${missingFields.join(', ')}` 
      });
      return;
    }

    // Validate file - make it optional for testing
    if (!req.file) {
      log('No CV file provided, proceeding without attachment');
    }
    
    // Prepare attachments if CV was uploaded
    const attachments = [];
    if (req.file) {
      attachments.push({
        filename: req.file.originalname,
        path: req.file.path
      });
    }

    const result = await sendEmail('jobApplication', req.body, attachments);
    log('Job application result: ' + JSON.stringify(result));

    // Clean up the uploaded file after sending
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) log('Error deleting file: ' + err.message);
      });
    }

    res.json(result);
  } catch (error) {
    log('Error in job application route: ' + error.message);
    // Clean up the uploaded file if there was an error
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) log('Error deleting file: ' + err.message);
      });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/chatbot-lead', async (req, res) => {
  try {
    log('Received chatbot lead: ' + JSON.stringify(req.body));
    const result = await sendEmail('chatbotLead', req.body);
    log('Chatbot lead result: ' + JSON.stringify(result));
    res.json(result);
  } catch (error) {
    log('Error in chatbot lead route: ' + error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  log('Health check request received');
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Start server
const server = app.listen(PORT, () => {
  log(`Email service listening on port: ${PORT}`);
}); 