import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { icons } from "../../Assets/Assets";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  User,
  UserCheck,
  Key,
  RefreshCw,
  X,
  ArrowLeft,
} from "lucide-react";

// Styled Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 animate-fade-in-down">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

// Form Input Component with Validation
const FormInput = ({
  label,
  type,
  name,
  value,
  onChange,
  placeholder,
  error,
  icon: Icon,
  showPasswordToggle = false,
  togglePassword = () => {},
  showPassword = false,
  className = "",
  required = true,
}) => {
  return (
    <div className={`relative ${className}`}>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon size={18} className="text-gray-400" />
        </div>
        <input
          type={type}
          name={name}
          className={`w-full border ${
            error ? "border-red-500" : "border-gray-300"
          }
            rounded-lg pl-10 ${
              showPasswordToggle ? "pr-10" : "pr-3"
            } py-2.5 outline-none focus:ring-2 focus:ring-orange-400 transition-all`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        {showPasswordToggle && (
          <div
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={togglePassword}
          >
            {showPassword ? (
              <EyeOff size={18} className="text-gray-400 hover:text-gray-600" />
            ) : (
              <Eye size={18} className="text-gray-400 hover:text-gray-600" />
            )}
          </div>
        )}
      </div>
      {error && (
        <div className="flex items-center mt-1 text-red-500 text-xs">
          <AlertCircle size={12} className="mr-1" />
          {error}
        </div>
      )}
    </div>
  );
};

// OTP Input Component
const OtpInput = ({ numInputs = 6, value, onChange }) => {
  const inputRefs = Array(numInputs)
    .fill(0)
    .map(() => React.createRef());

  const handleChange = (e, index) => {
    const newValue = [...value];
    newValue[index] = e.target.value;
    onChange(newValue.join(""));

    // Auto focus next input
    if (e.target.value && index < numInputs - 1) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // On backspace, clear current and focus previous
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text/plain").slice(0, numInputs);
    onChange(pasteData);

    // Fill the inputs and focus the last filled input
    const newValue = [...value];
    for (let i = 0; i < pasteData.length; i++) {
      newValue[i] = pasteData[i];
    }
  };

  return (
    <div className="flex justify-center gap-2">
      {Array(numInputs)
        .fill(0)
        .map((_, index) => (
          <input
            key={index}
            ref={inputRefs[index]}
            className="w-12 h-12 text-center text-xl rounded-md border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:border-transparent"
            type="text"
            maxLength={1}
            value={value[index] || ""}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
          />
        ))}
    </div>
  );
};

// Authentication Component
const Login = () => {
  // State Management
  const [authMode, setAuthMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Modals management
  const [showVerifyOtpModal, setShowVerifyOtpModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);

  // Auth Context and Navigation
  const { setIsAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // API Base URL
  const API_BASE_URL = process.env.REACT_APP_API_URL;

  // Request configuration
  const axiosConfig = {
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true, // Enable cookies
  };

  // Validation Rules
  const validation = {
    name: (value) => {
      if (!value) return "Name is required";
      if (value.length < 2) return "Name must be at least 2 characters";
      return null;
    },
    email: (value) => {
      if (!value) return "Email is required";
      if (!/^\S+@\S+\.\S+$/.test(value)) return "Email format is invalid";
      return null;
    },
    password: (value) => {
      if (!value) return "Password is required";
      if (value.length < 6) return "Password must be at least 6 characters";
      if (!/(?=.*[A-Z])/.test(value))
        return "Password must contain at least one uppercase letter";
      if (!/(?=.*[0-9])/.test(value))
        return "Password must contain at least one number";
      return null;
    },
    confirmPassword: (value) => {
      if (!value) return "Please confirm your password";
      if (value !== formData.password) return "Passwords do not match";
      return null;
    },
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    if (authMode === "register") {
      newErrors.name = validation.name(formData.name);
      newErrors.confirmPassword = validation.confirmPassword(
        formData.confirmPassword
      );
    }

    newErrors.email = validation.email(formData.email);
    newErrors.password = validation.password(formData.password);

    // Remove null values
    Object.keys(newErrors).forEach((key) => {
      if (newErrors[key] === null) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate reset password form
  const validateResetPasswordForm = () => {
    const newErrors = {};

    if (!newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!confirmNewPassword) {
      newErrors.confirmNewPassword = "Please confirm your password";
    } else if (confirmNewPassword !== newPassword) {
      newErrors.confirmNewPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  // Handle form submission
  // Modified handleSubmit function with improved error handling
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      let endpoint = "/auth/login";
      let data = {
        email: formData.email,
        password: formData.password,
      };

      if (authMode === "register") {
        endpoint = "/auth/register";
        data = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        };
      }

      const res = await axios.post(`${API_BASE_URL}${endpoint}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        localStorage.setItem("authToken", res.data.token);
        if (authMode === "register") {
          toast.success("Registration successful!");

          // Store userId in localStorage for OTP verification
          if (res.data.user && res.data.user.userId) {
            localStorage.setItem("userId", res.data.user.userId);
          }

          setShowVerifyOtpModal(true);

          // Send verification OTP
          try {
            await axios.post(
              `${API_BASE_URL}/auth/send-verify-otp`,
              { userId: res.data.user.userId },
              {
                headers: {
                  "Content-Type": "application/json",
                },
                withCredentials: true,
              }
            );
            toast.success("Verification OTP sent to your email");
          } catch (err) {
            console.error("Failed to send OTP:", err);
            toast.error("Failed to send verification OTP");
          }
        } else {
          toast.success("Login successful!");
          setIsAuthenticated(true);
          navigate("/");
        }
      } else {
        toast.error(res.data.message || "An error occurred");
      }
    } catch (err) {
      console.error("Error:", err);

      if (err.code === "ECONNABORTED") {
        toast.error("Request timed out. Please try again.");
      } else if (err.response?.status === 401) {
        toast.error("Invalid email or password");
      } else if (err.response?.status === 429) {
        toast.error("Too many attempts. Please try again later.");
      } else if (err.response?.status === 500) {
        toast.error("Server error. Please try again later.");
      } else if (err.code === "ERR_NETWORK") {
        toast.error(
          "Network error. Please check your connection or server status."
        );
      } else {
        toast.error(
          err.response?.data?.message || "An error occurred. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle email verification
  const handleVerifyEmail = async () => {
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/auth/verify-account`,
        { userId: localStorage.getItem("userId"), otp },
        axiosConfig
      );

      if (res.data.success) {
        toast.success("Email verified successfully!");
        setShowVerifyOtpModal(false);
        setAuthMode("login");
      } else {
        toast.error(res.data.message || "Verification failed");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Verification failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle forgot password request
  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!resetEmail || !/^\S+@\S+\.\S+$/.test(resetEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/auth/send-reset-otp`,
        { email: resetEmail },
        axiosConfig
      );

      if (res.data.success) {
        toast.success("Password reset OTP sent to your email");
        setShowForgotPasswordModal(false);
        setShowResetPasswordModal(true);
      } else {
        toast.error(res.data.message || "Failed to send reset OTP");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to send reset OTP. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle password reset
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!validateResetPasswordForm()) {
      return;
    }

    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/auth/reset-password`,
        {
          email: resetEmail,
          otp,
          newPassword,
        },
        axiosConfig
      );

      if (res.data.success) {
        toast.success("Password reset successful!");
        setShowResetPasswordModal(false);
        setAuthMode("login");
        setOtp("");
        setNewPassword("");
        setConfirmNewPassword("");
      } else {
        toast.error(res.data.message || "Password reset failed");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Password reset failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle resend verification OTP
  const handleResendVerificationOtp = async () => {
    setIsLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/auth/send-verify-otp`,
        { userId: localStorage.getItem("userId") },
        axiosConfig
      );

      if (res.data.success) {
        toast.success("Verification OTP resent to your email");
      } else {
        toast.error(res.data.message || "Failed to resend OTP");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to resend OTP. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Panel */}
      <div className="w-full lg:w-2/5 bg-[#F1F6FF] flex flex-col justify-center items-center p-4 md:p-8">
        <div className="lg:relative lg:left-20 xl:left-40 flex flex-col items-center justify-center lg:items-start w-full max-w-md">
          <img src={icons.logo} alt="Company Logo" className="w-4/5 mb-6" />

          <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md z-10">
            <h2 className="text-lg font-semibold mb-1 text-gray-700">
              Welcome to our HRMS
            </h2>
            <h3 className="text-xl font-bold mb-1 text-gray-800">
              {authMode === "login"
                ? "Sign In to See Latest Updates"
                : "Create Your Account"}
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {authMode === "login"
                ? "Enter your credentials to access your account"
                : "Fill in the form below to create your account"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {authMode === "register" && (
                <FormInput
                  label="Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  error={errors.name}
                  icon={User}
                />
              )}

              <FormInput
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                error={errors.email}
                icon={Mail}
              />

              <FormInput
                label="Password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                error={errors.password}
                icon={Lock}
                showPasswordToggle={true}
                togglePassword={togglePasswordVisibility}
                showPassword={showPassword}
              />

              {authMode === "register" && (
                <FormInput
                  label="Confirm Password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  error={errors.confirmPassword}
                  icon={Lock}
                  showPasswordToggle={true}
                  togglePassword={toggleConfirmPasswordVisibility}
                  showPassword={showConfirmPassword}
                />
              )}

              {authMode === "login" && (
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <button
                      type="button"
                      onClick={() => setShowForgotPasswordModal(true)}
                      className="font-medium text-orange-500 hover:text-orange-600"
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex justify-center items-center bg-[#FF8000] hover:bg-orange-600 active:bg-orange-800 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    {authMode === "login"
                      ? "Signing in..."
                      : "Creating account..."}
                  </div>
                ) : authMode === "login" ? (
                  "Sign in"
                ) : (
                  "Create account"
                )}
              </button>

              <div className="text-center">
                {authMode === "login" ? (
                  <p className="text-sm text-gray-500">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("register");
                        setFormData({
                          name: "",
                          email: "",
                          password: "",
                          confirmPassword: "",
                        });
                        setErrors({});
                      }}
                      className="font-medium text-orange-500 hover:text-orange-600"
                    >
                      Sign up
                    </button>
                  </p>
                ) : (
                  <p className="text-sm text-gray-500">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("login");
                        setFormData({
                          name: "",
                          email: "",
                          password: "",
                          confirmPassword: "",
                        });
                        setErrors({});
                      }}
                      className="font-medium text-orange-500 hover:text-orange-600"
                    >
                      Sign in
                    </button>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="hidden lg:flex w-3/5 bg-[#06006D] text-white justify-center items-start flex-col p-20 xl:p-32 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-5 left-5 w-64 h-64 rounded-full bg-white/10"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white/10"></div>
          <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-orange-400/20"></div>
        </div>

        <div className="relative z-10">
          <img
            src={icons.solid}
            alt="Company Branding"
            className="w-52 mb-12"
          />

          <p className="text-2xl xl:text-5xl italic mb-4 font-extralight tracking-wide">
            Empowering people
          </p>
          <p className="text-2xl xl:text-5xl xl:leading-relaxed italic font-extralight tracking-wide">
            through seamless{" "}
            <span className="font-black text-4xl xl:text-7xl text-[#FF9819] italic leading-relaxed">
              Student management
            </span>
          </p>
        </div>
      </div>

      {/* Email Verification OTP Modal */}
      <Modal
        isOpen={showVerifyOtpModal}
        onClose={() => setShowVerifyOtpModal(false)}
        title="Verify Your Email"
      >
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <UserCheck size={48} className="text-orange-500" />
          </div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            Enter Verification Code
          </h4>
          <p className="text-gray-600 text-sm">
            We've sent a 6-digit verification code to your email address. Please
            enter it below to verify your account.
          </p>
        </div>

        <div className="mb-6">
          <OtpInput numInputs={6} value={otp} onChange={setOtp} />
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleVerifyEmail}
            className="w-full flex justify-center items-center bg-[#FF8000] hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Verifying...
              </div>
            ) : (
              "Verify Email"
            )}
          </button>

          <div className="text-center text-sm">
            <button
              onClick={handleResendVerificationOtp}
              className="text-orange-500 hover:text-orange-600 font-medium flex items-center justify-center w-full gap-1"
              disabled={isLoading}
            >
              <RefreshCw size={14} />
              Resend Code
            </button>
          </div>
        </div>
      </Modal>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
        title="Forgot Password"
      >
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Key size={48} className="text-orange-500" />
          </div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            Reset Your Password
          </h4>
          <p className="text-gray-600 text-sm">
            Enter your email address and we'll send you a code to reset your
            password.
          </p>
        </div>

        <form onSubmit={handleForgotPassword} className="space-y-4">
          <FormInput
            label="Email Address"
            type="email"
            name="resetEmail"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="name@company.com"
            error={null}
            icon={Mail}
          />

          <button
            type="submit"
            className="w-full flex justify-center items-center bg-[#FF8000] hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Sending...
              </div>
            ) : (
              "Send Reset Code"
            )}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowForgotPasswordModal(false)}
              className="text-gray-500 hover:text-gray-700 text-sm flex items-center justify-center w-full gap-1"
            >
              <ArrowLeft size={14} />
              Back to Login
            </button>
          </div>
        </form>
      </Modal>

      {/* Reset Password Modal */}
      <Modal
        isOpen={showResetPasswordModal}
        onClose={() => setShowResetPasswordModal(false)}
        title="Reset Password"
      >
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Lock size={48} className="text-orange-500" />
          </div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            Create New Password
          </h4>
          <p className="text-gray-600 text-sm">
            Enter the verification code sent to your email and create a new
            password.
          </p>
        </div>

        <form onSubmit={handleResetPassword} className="space-y-4">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Verification Code
            </label>
            <OtpInput numInputs={6} value={otp} onChange={setOtp} />
          </div>

          <FormInput
            label="New Password"
            type={showPassword ? "text" : "password"}
            name="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.newPassword}
            icon={Lock}
            showPasswordToggle={true}
            togglePassword={togglePasswordVisibility}
            showPassword={showPassword}
          />

          <FormInput
            label="Confirm New Password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmNewPassword"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.confirmNewPassword}
            icon={Lock}
            showPasswordToggle={true}
            togglePassword={toggleConfirmPasswordVisibility}
            showPassword={showConfirmPassword}
          />

          <button
            type="submit"
            className="w-full flex justify-center items-center bg-[#FF8000] hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Resetting...
              </div>
            ) : (
              "Reset Password"
            )}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setShowResetPasswordModal(false);
                setShowForgotPasswordModal(true);
              }}
              className="text-gray-500 hover:text-gray-700 text-sm flex items-center justify-center w-full gap-1"
            >
              <ArrowLeft size={14} />
              Back to Email Entry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Login;
