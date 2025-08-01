const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  isAccountVerified: {
    type: Boolean,
    default: false
  },
  verifyOtp: {
    type: String,
    default: ''
  },
  verifyOtpExpireAt: {
    type: Number,
    default: 0
  },
  resetOtp: {
    type: String,
    default: ''
  },
  resetOtpExpireAt: {
    type: Number,
    default: 0
  },
  role: {
    type: String,
    enum: ['User', 'Admin'],
    default: 'Admin'
  },
  profileImage: {
    type: String,
    default: ''
  },
  lastLogin: {
    type: Date
  }
}, { timestamps: true });

// Indexes for faster queries
userSchema.index({ email: 1 });

// Add method to check if account needs verification
userSchema.methods.needsVerification = function() {
  return !this.isAccountVerified;
};

// Add method to check if password reset OTP is valid
userSchema.methods.isResetOtpValid = function() {
  return this.resetOtp && this.resetOtpExpireAt > Date.now();
};

// Add method to check if verification OTP is valid
userSchema.methods.isVerifyOtpValid = function() {
  return this.verifyOtp && this.verifyOtpExpireAt > Date.now();
};

const User = mongoose.model('User', userSchema);

module.exports = User;