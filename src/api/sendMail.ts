import nodemailer from 'nodemailer';

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface JobApplication {
  name: string;
  number: string;
  email: string;
  location: string;
  willingToWork: string;
  jobTitle: string;
  cvFile?: File;
}

interface PackageInquiry {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  business: string;
  packageName: string;
}

export const sendJobApplicationEmail = async (application: JobApplication) => {
  try {
    // Email to admin
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Job Application: ${application.jobTitle}`,
      html: `
        <h2>New Job Application Received</h2>
        <p><strong>Position:</strong> ${application.jobTitle}</p>
        <p><strong>Applicant Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${application.name}</li>
          <li><strong>Email:</strong> ${application.email}</li>
          <li><strong>Phone:</strong> ${application.number}</li>
          <li><strong>Location:</strong> ${application.location}</li>
          <li><strong>Willing to Work with Benefits:</strong> ${application.willingToWork}</li>
        </ul>
      `,
      attachments: application.cvFile ? [
        {
          filename: 'CV.pdf',
          content: application.cvFile
        }
      ] : []
    });

    // Confirmation email to applicant
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: application.email,
      subject: `Application Received: ${application.jobTitle}`,
      html: `
        <h2>Thank you for your application!</h2>
        <p>Dear ${application.name},</p>
        <p>We have received your application for the position of <strong>${application.jobTitle}</strong>.</p>
        <p>Our team will review your application and get back to you soon.</p>
        <br>
        <p>Best regards,</p>
        <p>VB Groups HR Team</p>
      `
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

export const sendPackageInquiryEmail = async (inquiry: PackageInquiry) => {
  try {
    // Email to admin
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Package Inquiry: ${inquiry.packageName}`,
      html: `
        <h2>New Package Inquiry Received</h2>
        <p><strong>Package:</strong> ${inquiry.packageName}</p>
        <p><strong>Inquiry Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${inquiry.name}</li>
          <li><strong>Email:</strong> ${inquiry.email}</li>
          <li><strong>Phone:</strong> ${inquiry.phone}</li>
          <li><strong>WhatsApp:</strong> ${inquiry.whatsapp || 'Not provided'}</li>
          <li><strong>Business:</strong> ${inquiry.business}</li>
        </ul>
        <br>
        <p><strong>Action Required:</strong> Please follow up with this potential client regarding the ${inquiry.packageName} package.</p>
      `
    });

    // Confirmation email to inquirer
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: inquiry.email,
      subject: `Inquiry Received: ${inquiry.packageName}`,
      html: `
        <h2>Thank you for your inquiry!</h2>
        <p>Dear ${inquiry.name},</p>
        <p>We have received your inquiry about the <strong>${inquiry.packageName}</strong> package.</p>
        <p>Our team will review your details and get back to you within 24 hours with more information about:</p>
        <ul>
          <li>Detailed package features</li>
          <li>Pricing and payment options</li>
          <li>Delivery timeline</li>
          <li>Next steps</li>
        </ul>
        <br>
        <p>If you have any urgent questions, feel free to reach out to us directly.</p>
        <br>
        <p>Best regards,</p>
        <p>VB Groups Team</p>
      `
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending package inquiry email:', error);
    throw new Error('Failed to send package inquiry email');
  }
}; 