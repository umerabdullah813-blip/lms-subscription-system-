import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaTimes, FaRocket, FaCreditCard, FaSignOutAlt } from "react-icons/fa";

export default function SuccessPopup({ isOpen, onClose, type, message, details }) {
  const getPopupConfig = () => {
    switch (type) {
      case "login":
        return {
          icon: FaRocket,
          title: "Welcome Back!",
          message: message || "You have successfully logged in",
          color: "from-teal-500 to-cyan-500",
          iconBg: "bg-teal-100",
          iconColor: "text-teal-600",
        };
      case "purchase":
        return {
          icon: FaCreditCard,
          title: "Subscription Successful!",
          message: message || "Your subscription has been activated",
          color: "from-green-500 to-emerald-500",
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
        };
      case "logout":
        return {
          icon: FaSignOutAlt,
          title: "Logged Out!",
          message: message || "You have been successfully logged out",
          color: "from-blue-500 to-indigo-500",
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
        };
      default:
        return {
          icon: FaCheckCircle,
          title: "Success!",
          message: message || "Operation completed successfully",
          color: "from-teal-500 to-cyan-500",
          iconBg: "bg-teal-100",
          iconColor: "text-teal-600",
        };
    }
  };

  const config = getPopupConfig();
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-[10000]"
            onClick={onClose}
          />

          {/* Popup */}
          <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full pointer-events-auto relative overflow-hidden"
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${config.color} opacity-10`} />
              
              {/* Content */}
              <div className="relative p-8">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <FaTimes className="w-5 h-5" />
                </button>

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className={`${config.iconBg} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon className={`w-10 h-10 ${config.iconColor}`} />
                </motion.div>

                {/* Success Checkmark Animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute top-8 left-1/2 transform -translate-x-1/2"
                >
                  <div className={`bg-gradient-to-r ${config.color} text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg`}>
                    <FaCheckCircle className="w-8 h-8" />
                  </div>
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-2xl font-bold text-gray-900 text-center mb-2"
                >
                  {config.title}
                </motion.h3>

                {/* Message */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-600 text-center mb-4"
                >
                  {config.message}
                </motion.p>

                {/* Details */}
                {details && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gray-50 rounded-xl p-4 mb-4"
                  >
                    {Object.entries(details).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-1">
                        <span className="text-sm text-gray-600 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}:
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className={`w-full bg-gradient-to-r ${config.color} text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Continue
                </motion.button>
              </div>

              {/* Confetti Effect */}
              {type === "purchase" && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        x: "50%",
                        y: "50%",
                        opacity: 1,
                        scale: 1,
                      }}
                      animate={{
                        x: `${50 + (Math.random() - 0.5) * 200}%`,
                        y: `${50 + (Math.random() - 0.5) * 200}%`,
                        opacity: 0,
                        scale: 0,
                      }}
                      transition={{
                        duration: 2,
                        delay: Math.random() * 0.5,
                        ease: "easeOut",
                      }}
                      className="absolute w-2 h-2 rounded-full"
                      style={{
                        background: [
                          "#10b981",
                          "#3b82f6",
                          "#8b5cf6",
                          "#f59e0b",
                          "#ef4444",
                        ][Math.floor(Math.random() * 5)],
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
