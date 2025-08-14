// Save this as test-email.js in your server folder
require('dotenv').config();
const nodemailer = require('nodemailer');

// Create nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  debug: true // Enable debug logs
});

// Test email
const testEmail = {
  from: process.env.SMTP_FROM,
  to: process.env.NOTIFICATION_EMAIL,
  subject: 'Test Email',
  text: 'This is a test email to verify the email service is working.'
};

// Send test email
transporter.verify()
  .then(() => {
    console.log('SMTP connection verified successfully');
    return transporter.sendMail(testEmail);
  })
  .then(info => {
    console.log('Test email sent successfully');
    console.log('Message ID:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  })
  .catch(error => {
    console.error('Error:', error);
  });