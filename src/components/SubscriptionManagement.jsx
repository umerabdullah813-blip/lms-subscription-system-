import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaCalendarAlt,
  FaBuilding,
  FaUser,
  FaClock,
  FaSpinner,
  FaDownload,
  FaRefresh,
} from "react-icons/fa";

export default function SubscriptionManagement() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPlan, setFilterPlan] = useState("all");
  const [sortBy, setSortBy] = useState("expiryDate");

  // Dummy Data
  const dummySubscriptions = [
    {
      id: 1,
      companyName: "Tech Academy",
      customerName: "John Smith",
      email: "john@techacademy.com",
      plan: "Yearly",
      startDate: "2024-01-15",
      expiryDate: "2025-01-15",
      status: "active",
      price: 999,
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      companyName: "EduLearn Pro",
      customerName: "Sarah Johnson",
      email: "sarah@edulearn.com",
      plan: "Monthly",
      startDate: "2024-11-01",
      expiryDate: "2024-12-01",
      status: "expiring_soon",
      price: 99,
      createdAt: "2024-11-01",
    },
    {
      id: 3,
      companyName: "SkillUp Institute",
      customerName: "Mike Davis",
      email: "mike@skillup.com",
      plan: "Quarterly",
      startDate: "2024-09-01",
      expiryDate: "2024-12-01",
      status: "expired",
      price: 299,
      createdAt: "2024-09-01",
    },
    {
      id: 4,
      companyName: "LearnFast Corp",
      customerName: "Emily Brown",
      email: "emily@learnfast.com",
      plan: "Yearly",
      startDate: "2023-06-01",
      expiryDate: "2024-06-01",
      status: "expired",
      price: 999,
      createdAt: "2023-06-01",
    },
    {
      id: 5,
      companyName: "Digital Skills Hub",
      customerName: "David Wilson",
      email: "david@digitalskills.com",
      plan: "Monthly",
      startDate: "2024-11-15",
      expiryDate: "2024-12-15",
      status: "active",
      price: 99,
      createdAt: "2024-11-15",
    },
    {
      id: 6,
      companyName: "Online Learning Center",
      customerName: "Lisa Anderson",
      email: "lisa@onlinelearning.com",
      plan: "Quarterly",
      startDate: "2024-10-01",
      expiryDate: "2025-01-01",
      status: "active",
      price: 299,
      createdAt: "2024-10-01",
    },
    {
      id: 7,
      companyName: "Career Boost Academy",
      customerName: "Robert Taylor",
      email: "robert@careerboost.com",
      plan: "Monthly",
      startDate: "2024-11-20",
      expiryDate: "2024-12-20",
      status: "expiring_soon",
      price: 99,
      createdAt: "2024-11-20",
    },
    {
      id: 8,
      companyName: "Professional Training Co",
      customerName: "Jennifer Martinez",
      email: "jennifer@protraining.com",
      plan: "Yearly",
      startDate: "2024-03-01",
      expiryDate: "2025-03-01",
      status: "active",
      price: 999,
      createdAt: "2024-03-01",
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
    } else if (diffDays <= 7) {
      return { status: "expiring_soon", daysRemaining: diffDays };
    } else {
      return { status: "active", daysRemaining: diffDays };
    }
  };

  // Update subscription statuses based on expiry dates
  useEffect(() => {
    const updateStatuses = () => {
      setSubscriptions((prev) =>
        prev.map((sub) => {
          const calculated = calculateSubscriptionStatus(sub.expiryDate);
          return {
            ...sub,
            status: calculated.status,
            daysRemaining: calculated.daysRemaining,
          };
        })
      );
    };

    // Update immediately
    updateStatuses();

    // Update every hour to check for expired subscriptions
    const interval = setInterval(updateStatuses, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // Load subscriptions
  useEffect(() => {
    const loadSubscriptions = async () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const subscriptionsWithStatus = dummySubscriptions.map((sub) => {
          const calculated = calculateSubscriptionStatus(sub.expiryDate);
          return {
            ...sub,
            status: calculated.status,
            daysRemaining: calculated.daysRemaining,
          };
        });
        setSubscriptions(subscriptionsWithStatus);
        setLoading(false);
      }, 500);
    };

    loadSubscriptions();
  }, []);

  // Filter and sort subscriptions
  const filteredAndSortedSubscriptions = useMemo(() => {
    let filtered = subscriptions.filter((sub) => {
      const matchesSearch =
        sub.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "all" || sub.status === filterStatus;
      const matchesPlan = filterPlan === "all" || sub.plan === filterPlan;

      return matchesSearch && matchesStatus && matchesPlan;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "expiryDate":
          return new Date(a.expiryDate) - new Date(b.expiryDate);
        case "companyName":
          return a.companyName.localeCompare(b.companyName);
        case "plan":
          return a.plan.localeCompare(b.plan);
        case "status":
          const statusOrder = { expired: 0, expiring_soon: 1, active: 2 };
          return statusOrder[a.status] - statusOrder[b.status];
        default:
          return 0;
      }
    });

    return filtered;
  }, [subscriptions, searchTerm, filterStatus, filterPlan, sortBy]);

  // Get status badge
  const getStatusBadge = (status, daysRemaining) => {
    const badges = {
      active: {
        icon: FaCheckCircle,
        text: "Active",
        color: "bg-green-100 text-green-800 border-green-200",
        iconColor: "text-green-600",
      },
      expiring_soon: {
        icon: FaExclamationTriangle,
        text: `Expiring Soon (${daysRemaining} days)`,
        color: "bg-orange-100 text-orange-800 border-orange-200",
        iconColor: "text-orange-600",
      },
      expired: {
        icon: FaTimesCircle,
        text: "Expired",
        color: "bg-red-100 text-red-800 border-red-200",
        iconColor: "text-red-600",
      },
    };

    const badge = badges[status] || badges.active;
    const Icon = badge.icon;

    return (
      <span
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${badge.color}`}
      >
        <Icon className={`w-3 h-3 ${badge.iconColor}`} />
        {badge.text}
      </span>
    );
  };

  // Get plan badge
  const getPlanBadge = (plan) => {
    const planColors = {
      Monthly: "bg-blue-100 text-blue-800 border-blue-200",
      Quarterly: "bg-purple-100 text-purple-800 border-purple-200",
      Yearly: "bg-teal-100 text-teal-800 border-teal-200",
    };

    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${planColors[plan] || "bg-gray-100 text-gray-800"}`}
      >
        {plan}
      </span>
    );
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Statistics
  const stats = useMemo(() => {
    const total = subscriptions.length;
    const active = subscriptions.filter((s) => s.status === "active").length;
    const expiringSoon = subscriptions.filter(
      (s) => s.status === "expiring_soon"
    ).length;
    const expired = subscriptions.filter((s) => s.status === "expired").length;

    return { total, active, expiringSoon, expired };
  }, [subscriptions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 p-4 md:p-6 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Subscription Management
              </h1>
              <p className="text-gray-600">
                Manage and monitor all LMS subscriptions
              </p>
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Refresh subscriptions
                  window.location.reload();
                }}
                className="bg-white text-teal-600 px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 border-2 border-teal-500 hover:bg-teal-50 transition-all duration-300"
              >
                <FaRefresh className="w-4 h-4" />
                Refresh
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <FaPlus className="w-4 h-4" />
                Add Subscription
              </motion.button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Subscriptions</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <FaBuilding className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active</p>
                  <p className="text-3xl font-bold text-green-600">{stats.active}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <FaCheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-md border-l-4 border-orange-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Expiring Soon</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {stats.expiringSoon}
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <FaExclamationTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-md border-l-4 border-red-500"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Expired</p>
                  <p className="text-3xl font-bold text-red-600">{stats.expired}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <FaTimesCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl p-6 shadow-md mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-teal-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search company, name, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all duration-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="expiring_soon">Expiring Soon</option>
                <option value="expired">Expired</option>
              </select>

              {/* Plan Filter */}
              <select
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all duration-300"
              >
                <option value="all">All Plans</option>
                <option value="Monthly">Monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Yearly">Yearly</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-teal-300 focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all duration-300"
              >
                <option value="expiryDate">Sort by Expiry</option>
                <option value="companyName">Sort by Company</option>
                <option value="plan">Sort by Plan</option>
                <option value="status">Sort by Status</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Subscriptions Table */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="mb-4"
            >
              <FaSpinner className="w-12 h-12 text-teal-500" />
            </motion.div>
            <p className="text-gray-600 text-lg">Loading subscriptions...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Company / Customer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Start Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Expiry Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Days Remaining
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <AnimatePresence>
                    {filteredAndSortedSubscriptions.length > 0 ? (
                      filteredAndSortedSubscriptions.map((subscription, index) => (
                        <motion.tr
                          key={subscription.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          className={`hover:bg-gray-50 transition-colors ${
                            subscription.status === "expired"
                              ? "bg-red-50"
                              : subscription.status === "expiring_soon"
                              ? "bg-orange-50"
                              : ""
                          }`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="flex items-center gap-2">
                                <FaBuilding className="w-4 h-4 text-gray-400" />
                                <div className="font-semibold text-gray-900">
                                  {subscription.companyName}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                                <FaUser className="w-3 h-3 text-gray-400" />
                                {subscription.customerName}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                {subscription.email}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getPlanBadge(subscription.plan)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                              {formatDate(subscription.startDate)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <FaCalendarAlt className="w-4 h-4 text-gray-400" />
                              {formatDate(subscription.expiryDate)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <FaClock
                                className={`w-4 h-4 ${
                                  subscription.daysRemaining <= 7
                                    ? "text-orange-500"
                                    : subscription.daysRemaining === 0
                                    ? "text-red-500"
                                    : "text-teal-500"
                                }`}
                              />
                              <span
                                className={`text-sm font-semibold ${
                                  subscription.daysRemaining <= 7
                                    ? "text-orange-600"
                                    : subscription.daysRemaining === 0
                                    ? "text-red-600"
                                    : "text-gray-700"
                                }`}
                              >
                                {subscription.daysRemaining === 0
                                  ? "Expired"
                                  : `${subscription.daysRemaining} days`}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(
                              subscription.status,
                              subscription.daysRemaining
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-semibold text-gray-900">
                              ${subscription.price}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <button
                                className="text-teal-600 hover:text-teal-800 p-2 hover:bg-teal-50 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <FaEdit className="w-4 h-4" />
                              </button>
                              <button
                                className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <FaTrash className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="px-6 py-12 text-center">
                          <div className="text-gray-400 mb-4">
                            <FaSearch className="w-12 h-12 mx-auto" />
                          </div>
                          <p className="text-gray-600 text-lg font-semibold">
                            No subscriptions found
                          </p>
                          <p className="text-gray-500 text-sm mt-2">
                            Try adjusting your search or filters
                          </p>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            {filteredAndSortedSubscriptions.length > 0 && (
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold">{filteredAndSortedSubscriptions.length}</span> of{" "}
                  <span className="font-semibold">{subscriptions.length}</span> subscriptions
                </p>
                <button className="text-teal-600 hover:text-teal-800 text-sm font-semibold flex items-center gap-2">
                  <FaDownload className="w-4 h-4" />
                  Export Data
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
