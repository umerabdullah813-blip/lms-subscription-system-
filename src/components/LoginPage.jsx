import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaUser, FaGoogle, FaArrowRight } from "react-icons/fa";
import SuccessPopup from "./SuccessPopup";

export default function LoginPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      // Login logic
      if (!formData.email || !formData.password) {
        setError("Please fill all fields");
        return;
      }
      // Simulate login
      const userData = {
        name: formData.name || formData.email.split("@")[0] || "User",
        email: formData.email,
        id: Date.now(),
      };
      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(userData));
      // Ensure it's saved
      const verify = localStorage.getItem("user");
      if (!verify) {
        setError("Failed to save login. Please try again.");
        return;
      }
      
      // Show success popup
      setShowSuccessPopup(true);
      
      // Call onLogin after popup animation
      setTimeout(() => {
        onLogin(userData);
      }, 2500);
    } else {
      // Signup logic
      if (!formData.name || !formData.email || !formData.password) {
        setError("Please fill all fields");
        return;
      }
      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      // Simulate signup
      const userData = {
        name: formData.name,
        email: formData.email,
        id: Date.now(),
      };
      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(userData));
      // Ensure it's saved
      const verify = localStorage.getItem("user");
      if (!verify) {
        setError("Failed to save account. Please try again.");
        return;
      }
      
      // Show success popup
      setShowSuccessPopup(true);
      
      // Call onLogin after popup animation
      setTimeout(() => {
        onLogin(userData);
      }, 2500);
    }
  };

  return (
    <>
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        type="login"
        message={isLogin ? "Welcome back! You're all set." : "Account created successfully! Welcome aboard."}
      />
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <FaUser className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-600">
              {isLogin
                ? "Login to access your subscription"
                : "Sign up to get started"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email (Gmail)
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="yourname@gmail.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {isLogin ? "Login" : "Sign Up"}
              <FaArrowRight className="w-4 h-4" />
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Google Login */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white text-gray-700 py-3 rounded-xl font-medium flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-gray-300 transition-all"
          >
            <FaGoogle className="w-5 h-5 text-red-500" />
            Continue with Google
          </motion.button>

          {/* Toggle Login/Signup */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setFormData({ name: "", email: "", password: "" });
              }}
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              {isLogin
                ? "Don't have an account? Sign Up"
                : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
    </>
  );
}
