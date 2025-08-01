const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const transporter = require("../config/nodemailer");
const { EMAIL_VERIFY_TEMPLATE, PASSWORD_RESET_TEMPLATE } = require('../config/emailTemplates');


module.exports.register = async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Missing Details' });
  }
  
  try {
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ success: false, message: "User Already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new userModel({ name, email, password: hashedPassword });
    await user.save();

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not defined in environment variables');
      return res.status(500).json({ success: false, message: 'Server configuration error' });
    }
    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Modified cookie settings for better cross-origin compatibility
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // true in production
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'lax' works better for local development
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    /*  // Sending mail
     const mailOptions = {
         from: process.env.SENDER_EMAIL,
         to: email,
         subject: 'Successfully Created Account',
         text: `Hey ${name}, Your account has been created with email id: ${email}`
     }
     await transporter.sendMail(mailOptions);
    */
    
    // Return user info (except password) for frontend use
    const userToReturn = {
      userId: user._id,
      name: user.name,
      email: user.email,
      isAccountVerified: user.isAccountVerified
    };
    
    return res.status(201).json({ 
      success: true, 
      message: "Registration successful",
      user: userToReturn
    });
    
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
module.exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not defined in environment variables');
      return res.status(500).json({ success: false, message: 'Server configuration error' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Modified cookie settings for better cross-origin compatibility
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // true in production
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'lax' works better for local development
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    // Return user info (except password) for frontend use
    const userToReturn = {
      _id: user._id,
      name: user.name,
      email: user.email,
      isAccountVerified: user.isAccountVerified
    };
    
    return res.status(200).json({ 
      success: true, 
      message: "Login successful",
      user: userToReturn
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.logout = async (req, res) => {
  try {
    res.clearCookie('token');

    return res.status(200).json({ success: true, message: 'Logged Out' });

  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Send verification OTP to the user's Email.
module.exports.sendVerificationOtp = async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }
    
    const user = await userModel.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.isAccountVerified) {
      return res.status(400).json({ success: false, message: "Your Account Already Verified." });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.verifyOtp = otp;
    user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

    await user.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'Verify Your Account',
      html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email)
    }
    
    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: 'Verification OTP sent on Email.' });

  } catch (error) {
    console.error("OTP sending error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
}

// verify the user using otp
module.exports.verifiyEmail = async (req, res) => {
  const { userId, otp } = req.body;

  if (!userId || !otp) {
    return res.status(400).json({ success: false, message: 'Missing Details' });
  }

  try {
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User Not Found' });
    }

    if (user.verifyOtp === '' || user.verifyOtp !== otp) {
      return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }

    if (user.verifyOtpExpireAt < Date.now()) {
      return res.status(400).json({ success: false, message: 'OTP Expired' });
    }

    user.isAccountVerified = true;
    user.verifyOtp = '';
    user.verifyOtpExpireAt = 0;

    await user.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: 'Successfully Verified',
      text: `Your Account Has Been Verified Successfully`,
    }
    
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: 'Email Verified Successfully' });

  } catch (error) {
    console.error("Email verification error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// check if the user is authenticated.
module.exports.isAuthenticated = async (req, res) => {
  try {
    // User is already authenticated by middleware
    // Return user info for frontend
    if (req.user) {
      const user = {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        isAccountVerified: req.user.isAccountVerified
      };
      
      return res.status(200).json({ 
        success: true,
        user: user 
      });
    }
    
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Authentication check error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
}

// Send Password reset OTP
module.exports.sendResetOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required.' });
  }

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      // For security reasons, don't reveal if user exists or not
      return res.status(200).json({ success: true, message: 'If the email exists, a password reset OTP has been sent.' });
    }
    
    const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.resetOtp = otp;
    user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

    await user.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: 'Password reset OTP',
      html: PASSWORD_RESET_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email)
    };

    await transporter.sendMail(mailOptions);

    // Don't reveal if user exists for security
    res.status(200).json({ success: true, message: 'If the email exists, a password reset OTP has been sent.' });

  } catch (error) {
    console.error("Reset OTP error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

//Reset user Password
module.exports.resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({ success: false, message: 'Email, OTP & Password are required.' });
  }
  
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not Found' });
    }

    if (user.resetOtp === "" || user.resetOtp !== otp) {
      return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }

    if (user.resetOtpExpireAt < Date.now()) {
      return res.status(400).json({ success: false, message: 'OTP expired' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    user.password = hashedPassword;
    user.resetOtp = '';
    user.resetOtpExpireAt = 0;

    await user.save();

    return res.status(200).json({ success: true, message: 'Password has been reset successfully' });

  } catch (error) {
    console.error("Password reset error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};