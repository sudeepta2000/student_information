const nodemailer = require('nodemailer');

// Create a transporter object
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: process.env.NODE_ENV === 'production' // Only verify SSL certs in production
  }
});

// Verify connection configuration
const verifyConnection = async () => {
  try {
    await transporter.verify();
    console.log('Email server connection established successfully');
    return true;
  } catch (error) {
    console.error('Error connecting to email server:', error);
    return false;
  }
};

// Initialize verification on server startup
verifyConnection();

module.exports = transporter;