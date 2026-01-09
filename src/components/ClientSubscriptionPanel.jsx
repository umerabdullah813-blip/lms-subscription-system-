import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaBuilding,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaClock,
  FaCreditCard,
  FaArrowUp,
  FaSync,
  FaDownload,
  FaCrown,
  FaRocket,
  FaStar,
} from "react-icons/fa";

export default function ClientSubscriptionPanel() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dummy Company Data
  const dummyCompanyData = {
    companyName: "Tech Academy",
    logo: "https://via.placeholder.com/60",
    email: "admin@techacademy.com",
    subscription: {
      plan: "Yearly",
      price: 999,
      startDate: "2024-01-15",
      expiryDate: "2025-01-15",
      status: "active",
    },
  };

  // Dummy Payment History
  const dummyPaymentHistory = [
    {
      id: 1,
      date: "2024-01-15",
      amount: 999,
      status: "Paid",
      invoice: "INV-2024-001",
      method: "Credit Card",
    },
    {
      id: 2,
      date: "2023-01-15",
      amount: 999,
      status: "Paid",
      invoice: "INV-2023-001",
      method: "Credit Card",
    },
    {
      id: 3,
      date: "2022-01-15",
      amount: 999,
      status: "Paid",
      invoice: "INV-2022-001",
      method: "Bank Transfer",
    },
    {
      id: 4,
      date: "2021-01-15",
      amount: 999,
      status: "Paid",
      invoice: "INV-2021-001",
      method: "Credit Card",
    },
  ];

  // Calculate subscription status and remaining days
  const calculateSubscriptionStatus = (expiryDate) => {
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

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Load subscription data
  useEffect(() => {
    const loadSubscription = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const calculated = calculateSubscriptionStatus(
          dummyCompanyData.subscription.expiryDate
        );
        setSubscription({
          ...dummyCompanyData.subscription,
          status: calculated.status,
          daysRemaining: calculated.daysRemaining,
        });
        setLoading(false);
      }, 500);
    };

    loadSubscription();

    // Update status every hour
    const interval = setInterval(() => {
      if (subscription) {
        const calculated = calculateSubscriptionStatus(
          dummyCompanyData.subscription.expiryDate
        );
        setSubscription((prev) => ({
          ...prev,
          status: calculated.status,
          daysRemaining: calculated.daysRemaining,
        }));
      }
    }, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // Get status badge
  const getStatusBadge = (status, daysRemaining) => {
    const badges = {
      active: {
        icon: FaCheckCircle,
        text: "Active",
        color: "bg-green-100 text-green-800 border-green-300",
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
      },
      expiring_soon: {
        icon: FaExclamationTriangle,
        text: `Expiring Soon (${daysRemaining} days)`,
        color: "bg-yellow-100 text-yellow-800 border-yellow-300",
        iconColor: "text-yellow-600",
        bgColor: "bg-yellow-50",
      },
      expired: {
        icon: FaTimesCircle,
        text: "Expired",
        color: "bg-red-100 text-red-800 border-red-300",
        iconColor: "text-red-600",
        bgColor: "bg-red-50",
      },
    };

    const badge = badges[status] || badges.active;
    const Icon = badge.icon;

    return (
      <div className={`flex items-center gap-3 p-4 rounded-xl border-2 ${badge.bgColor} ${badge.color.replace('text-', 'border-')}`}>
        <Icon className={`w-6 h-6 ${badge.iconColor}`} />
        <span className="font-semibold text-lg">{badge.text}</span>
      </div>
    );
  };

  // Get plan icon
  const getPlanIcon = (plan) => {
    const icons = {
      Monthly: FaRocket,
      Quarterly: FaStar,
      Yearly: FaCrown,
    };
    return icons[plan] || FaRocket;
  };

  // Get plan color
  const getPlanColor = (plan) => {
    const colors = {
      Monthly: "from-blue-500 to-cyan-500",
      Quarterly: "from-purple-500 to-pink-500",
      Yearly: "from-teal-500 to-cyan-500",
    };
    return colors[plan] || "from-gray-500 to-gray-600";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <FaSync className="w-12 h-12 text-teal-500 mx-auto" />
          </motion.div>
          <p className="text-gray-600 text-lg">Loading subscription details...</p>
        </div>
      </div>
    );
  }

  const PlanIcon = getPlanIcon(subscription.plan);
  const planColor = getPlanColor(subscription.plan);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                <FaBuilding className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {dummyCompanyData.companyName}
                </h1>
                <p className="text-gray-600 text-sm md:text-base">
                  {dummyCompanyData.email}
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className={`bg-gradient-to-r ${planColor} text-white px-6 py-3 rounded-xl flex items-center gap-3 shadow-md`}>
                <PlanIcon className="w-5 h-5" />
                <div>
                  <p className="text-xs opacity-90">Current Plan</p>
                  <p className="text-lg font-bold">{subscription.plan}</p>
                </div>
              </div>
              <div className="bg-gray-50 px-6 py-3 rounded-xl border-2 border-gray-200">
                <p className="text-xs text-gray-600">Price</p>
                <p className="text-2xl font-bold text-gray-900">${subscription.price}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Subscription Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Subscription Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Start Date */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500 text-white p-3 rounded-lg">
                  <FaCalendarAlt className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Start Date</p>
                  <p className="text-xl font-bold text-gray-900">
                    {formatDate(subscription.startDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* Expiry Date */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-500 text-white p-3 rounded-lg">
                  <FaCalendarAlt className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Expiry Date</p>
                  <p className="text-xl font-bold text-gray-900">
                    {formatDate(subscription.expiryDate)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Status and Remaining Days */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Status Badge */}
            <div>
              <p className="text-sm text-gray-600 font-medium mb-3">Status</p>
              {getStatusBadge(subscription.status, subscription.daysRemaining)}
            </div>

            {/* Remaining Days */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-100">
              <div className="flex items-center gap-3">
                <div className="bg-teal-500 text-white p-3 rounded-lg">
                  <FaClock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Days Remaining</p>
                  <p className={`text-3xl font-bold ${
                    subscription.daysRemaining <= 30
                      ? "text-orange-600"
                      : subscription.daysRemaining === 0
                      ? "text-red-600"
                      : "text-teal-600"
                  }`}>
                    {subscription.daysRemaining === 0
                      ? "Expired"
                      : `${subscription.daysRemaining} days`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <FaSync className="w-5 h-5" />
              Renew Subscription
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-white text-teal-600 px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 border-2 border-teal-500 hover:bg-teal-50 transition-all duration-300"
            >
              <FaArrowUp className="w-5 h-5" />
              Upgrade Plan
            </motion.button>
          </div>
        </motion.div>

        {/* Payment History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Payment History
            </h2>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors">
              <FaDownload className="w-4 h-4" />
              Export
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                    Invoice
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                    Payment Method
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dummyPaymentHistory.map((payment, index) => {
                  const isRecent = index === 0;
                  return (
                    <motion.tr
                      key={payment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      className={`hover:bg-gray-50 transition-colors ${
                        isRecent ? "bg-teal-50" : ""
                      }`}
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">
                            {formatDate(payment.date)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700 font-mono">
                          {payment.invoice}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="text-sm font-bold text-gray-900">
                          ${payment.amount}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <FaCreditCard className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {payment.method}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                          <FaCheckCircle className="w-3 h-3" />
                          {payment.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {dummyPaymentHistory.length === 0 && (
            <div className="text-center py-12">
              <FaCreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No payment history available</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
