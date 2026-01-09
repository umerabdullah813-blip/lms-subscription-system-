import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaSignOutAlt,
  FaCreditCard,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaClock,
  FaCrown,
  FaRocket,
  FaStar,
} from "react-icons/fa";

export default function Dashboard({ user, onLogout, onNavigateToSubscription, refreshSubscription }) {
  const [subscription, setSubscription] = useState(null);

  // Check if user has subscription
  useEffect(() => {
    const loadSubscription = () => {
      const savedSubscription = localStorage.getItem("subscription");
      if (savedSubscription) {
        setSubscription(JSON.parse(savedSubscription));
      } else {
        setSubscription(null);
      }
    };
    
    loadSubscription();
  }, [refreshSubscription]);

  // Calculate subscription status
  const calculateStatus = (expiryDate) => {
    if (!expiryDate) return { status: "none", daysRemaining: 0 };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { status: "expired", daysRemaining: 0 };
    } else if (diffDays <= 30) {
      return { status: "expiring_soon", daysRemaining: diffDays };
    } else {
      return { status: "active", daysRemaining: diffDays };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusBadge = (status, daysRemaining) => {
    const badges = {
      active: {
        icon: FaCheckCircle,
        text: "Active",
        color: "bg-green-100 text-green-800 border-green-300",
        iconColor: "text-green-600",
      },
      expiring_soon: {
        icon: FaExclamationTriangle,
        text: `Expiring Soon (${daysRemaining} days)`,
        color: "bg-yellow-100 text-yellow-800 border-yellow-300",
        iconColor: "text-yellow-600",
      },
      expired: {
        icon: FaTimesCircle,
        text: "Expired",
        color: "bg-red-100 text-red-800 border-red-300",
        iconColor: "text-red-600",
      },
      none: {
        icon: FaTimesCircle,
        text: "No Subscription",
        color: "bg-gray-100 text-gray-800 border-gray-300",
        iconColor: "text-gray-600",
      },
    };

    const badge = badges[status] || badges.none;
    const Icon = badge.icon;

    return (
      <span
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${badge.color}`}
      >
        <Icon className={`w-4 h-4 ${badge.iconColor}`} />
        {badge.text}
      </span>
    );
  };

  const getPlanIcon = (plan) => {
    const icons = {
      Monthly: FaRocket,
      Quarterly: FaStar,
      Yearly: FaCrown,
    };
    return icons[plan] || FaRocket;
  };

  const statusInfo = subscription
    ? calculateStatus(subscription.expiryDate)
    : { status: "none", daysRemaining: 0 };

  const PlanIcon = subscription ? getPlanIcon(subscription.plan) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50">
      {/* Profile Header */}
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {user?.name || "User"}
                </h2>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <FaSignOutAlt className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Subscription Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Subscription Status
              </h3>

              {subscription ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {getStatusBadge(statusInfo.status, statusInfo.daysRemaining)}
                    {PlanIcon && (
                      <div className="flex items-center gap-2 text-gray-700">
                        <PlanIcon className="w-5 h-5 text-teal-600" />
                        <span className="font-semibold">{subscription.plan}</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <FaCalendarAlt className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">Start Date</p>
                        <p className="font-semibold text-gray-900">
                          {formatDate(subscription.startDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaCalendarAlt className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-600">Expiry Date</p>
                        <p className="font-semibold text-gray-900">
                          {formatDate(subscription.expiryDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaClock className="w-5 h-5 text-teal-500" />
                      <div>
                        <p className="text-sm text-gray-600">Days Remaining</p>
                        <p className="font-semibold text-teal-600 text-xl">
                          {statusInfo.daysRemaining === 0
                            ? "Expired"
                            : `${statusInfo.daysRemaining} days`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaCreditCard className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-600">Amount Paid</p>
                        <p className="font-semibold text-gray-900">
                          ${subscription.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <FaCreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No active subscription</p>
                  <p className="text-sm text-gray-500">
                    Click below to purchase a subscription
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            {subscription && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onNavigateToSubscription}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <FaCreditCard className="w-5 h-5" />
                Renew Subscription
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNavigateToSubscription}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <FaCreditCard className="w-5 h-5" />
              {subscription ? "Manage Subscription" : "Buy Subscription"}
            </motion.button>
          </div>
        </motion.div>

        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome, {user?.name || "User"}! 👋
          </h2>
          <p className="text-lg text-white text-opacity-90">
            {subscription
              ? "Manage your subscription and access all features"
              : "Get started by purchasing a subscription to access the LMS admin panel"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
