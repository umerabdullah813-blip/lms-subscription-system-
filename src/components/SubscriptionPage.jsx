import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheck,
  FaTimes,
  FaCrown,
  FaRocket,
  FaStar,
  FaArrowRight,
  FaSpinner,
  FaShieldAlt,
  FaInfinity,
  FaUsers,
  FaClock,
  FaCalendarAlt,
  FaCreditCard,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [billingCycle, setBillingCycle] = useState("monthly"); // monthly or yearly

  // Subscription Plans Data - Time Based Access
  const plans = [
    {
      id: "basic",
      name: "Basic Plan",
      icon: FaRocket,
      price: { monthly: 29, yearly: 299 },
      description: "Perfect for getting started",
      duration: { monthly: "1 Month", yearly: "12 Months" },
      features: [
        "Full admin panel access",
        "Unlimited courses access",
        "Student management",
        "Basic analytics",
        "Email support",
        "Mobile responsive access",
      ],
      notIncluded: [
        "Priority support",
        "Advanced analytics",
        "API access",
      ],
      popular: false,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      id: "pro",
      name: "Pro Plan",
      icon: FaCrown,
      price: { monthly: 59, yearly: 599 },
      description: "Most popular choice",
      duration: { monthly: "1 Month", yearly: "12 Months" },
      features: [
        "Full admin panel access",
        "Unlimited courses access",
        "Advanced analytics",
        "Priority support",
        "Student management",
        "Certificate generation",
        "API access",
        "24/7 support",
      ],
      notIncluded: ["Custom branding"],
      popular: true,
      color: "from-teal-500 to-cyan-500",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-300",
    },
    {
      id: "premium",
      name: "Premium Plan",
      icon: FaStar,
      price: { monthly: 99, yearly: 999 },
      description: "For serious businesses",
      duration: { monthly: "1 Month", yearly: "12 Months" },
      features: [
        "Everything in Pro",
        "Full admin panel access",
        "Unlimited courses access",
        "Custom branding",
        "Dedicated support manager",
        "Advanced analytics",
        "White-label solution",
        "Custom integrations",
        "SLA guarantee",
      ],
      notIncluded: [],
      popular: false,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-300",
    },
  ];

  // Calculate savings for yearly plans
  const calculateSavings = (plan) => {
    const monthlyTotal = plan.price.monthly * 12;
    const yearlyPrice = plan.price.yearly;
    const savings = monthlyTotal - yearlyPrice;
    return savings.toFixed(0);
  };

  // Calculate expiry date
  const calculateExpiryDate = (plan, cycle) => {
    const months = cycle === "monthly" ? 1 : 12;
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + months);
    return expiryDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Handle subscription purchase
  const handleSubscribe = async (planId) => {
    setLoading(true);
    setSelectedPlan(planId);
    
    const plan = plans.find(p => p.id === planId);
    const expiryDate = calculateExpiryDate(plan, billingCycle);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert(
        `Subscribing to ${plan.name} (${billingCycle})...\n\n` +
        `Access valid till: ${expiryDate}\n\n` +
        `After ${expiryDate}, admin panel access will expire.`
      );
      // Here you would integrate with your payment API
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 p-4 md:p-6 w-full">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header Section */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block mb-4"
            >
              <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-full">
                <FaClock className="w-8 h-8" />
              </div>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Admin Panel Subscription
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-2">
              Time-based access to admin panel. Subscribe and get access for limited time.
            </p>
            <p className="text-lg text-teal-600 font-semibold max-w-2xl mx-auto mb-8">
              ⏰ Time expire hone ke baad admin panel access khatam ho jayega
            </p>

            {/* Billing Cycle Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span
                className={`text-sm font-medium ${
                  billingCycle === "monthly" ? "text-gray-900" : "text-gray-500"
                }`}
              >
                Monthly
              </span>
              <button
                onClick={() =>
                  setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")
                }
                className="relative w-14 h-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-300"
              >
                <motion.div
                  animate={{
                    x: billingCycle === "yearly" ? 24 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-6 h-6 bg-white rounded-full shadow-lg"
                />
              </button>
              <span
                className={`text-sm font-medium ${
                  billingCycle === "yearly" ? "text-gray-900" : "text-gray-500"
                }`}
              >
                Yearly
              </span>
              {billingCycle === "yearly" && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-r from-orange-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-full"
                >
                  Save up to 17%
                </motion.span>
              )}
            </div>
          </div>

          {/* Subscription Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            <AnimatePresence>
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                const currentPrice =
                  billingCycle === "monthly"
                    ? plan.price.monthly
                    : plan.price.yearly;
                const savings = calculateSavings(plan);
                const expiryDate = calculateExpiryDate(plan, billingCycle);

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className={`relative ${
                      plan.popular
                        ? "lg:scale-105 lg:-mt-4 lg:mb-4"
                        : ""
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                      >
                        <div className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                          <FaStar className="w-3 h-3" />
                          Most Popular
                        </div>
                      </motion.div>
                    )}

                    {/* Plan Card */}
                    <div
                      className={`bg-white rounded-2xl shadow-lg border-2 ${
                        plan.popular
                          ? "border-teal-300 shadow-2xl"
                          : plan.borderColor
                      } overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl`}
                    >
                      {/* Card Header */}
                      <div
                        className={`bg-gradient-to-r ${plan.color} p-6 text-white relative overflow-hidden`}
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-4">
                            <div className="bg-white bg-opacity-20 p-3 rounded-xl">
                              <Icon className="w-6 h-6" />
                            </div>
                            {billingCycle === "yearly" && savings > 0 && (
                              <span className="bg-white bg-opacity-20 text-xs font-bold px-2 py-1 rounded">
                                Save ${savings}
                              </span>
                            )}
                          </div>
                          <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                          <p className="text-white text-opacity-90 text-sm mb-2">
                            {plan.description}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-white text-opacity-80">
                            <FaCalendarAlt className="w-3 h-3" />
                            <span>Access: {plan.duration[billingCycle]}</span>
                          </div>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div className="p-6 border-b border-gray-100">
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-gray-900">
                            ${currentPrice}
                          </span>
                          <span className="text-gray-500">
                            /{billingCycle === "monthly" ? "month" : "year"}
                          </span>
                        </div>
                        {billingCycle === "yearly" && (
                          <p className="text-sm text-gray-500 mt-1">
                            ${(currentPrice / 12).toFixed(2)} per month
                          </p>
                        )}
                        <div className="mt-3 p-3 bg-teal-50 rounded-lg border border-teal-200">
                          <div className="flex items-center gap-2 text-sm text-teal-700">
                            <FaClock className="w-4 h-4" />
                            <span className="font-semibold">Access till:</span>
                          </div>
                          <p className="text-xs text-teal-600 mt-1">
                            {expiryDate}
                          </p>
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="p-6 flex-grow">
                        <ul className="space-y-4">
                          {plan.features.map((feature, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.4 + idx * 0.05 }}
                              className="flex items-start gap-3"
                            >
                              <div className="flex-shrink-0 mt-0.5">
                                <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-1 rounded-full">
                                  <FaCheck className="w-3 h-3" />
                                </div>
                              </div>
                              <span className="text-gray-700 text-sm">{feature}</span>
                            </motion.li>
                          ))}
                          {plan.notIncluded.map((feature, idx) => (
                            <li
                              key={`not-${idx}`}
                              className="flex items-start gap-3 opacity-50"
                            >
                              <div className="flex-shrink-0 mt-0.5">
                                <FaTimes className="w-3 h-3 text-gray-400" />
                              </div>
                              <span className="text-gray-500 text-sm line-through">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="p-6 pt-0">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSubscribe(plan.id)}
                          disabled={loading && selectedPlan === plan.id}
                          className={`w-full py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                            plan.popular
                              ? "bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
                              : `bg-gradient-to-r ${plan.color} hover:opacity-90`
                          } ${
                            loading && selectedPlan === plan.id
                              ? "opacity-75 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          {loading && selectedPlan === plan.id ? (
                            <>
                              <FaSpinner className="w-4 h-4 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            <>
                              Subscribe Now
                              <FaArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </motion.button>
                        <p className="text-xs text-gray-500 text-center mt-2">
                          Access expires on {expiryDate}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6 mb-8"
          >
            <div className="flex items-start gap-4">
              <div className="bg-orange-500 text-white p-3 rounded-full">
                <FaLock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  ⚠️ Time-Based Access
                </h3>
                <p className="text-gray-700 mb-2">
                  <strong>Important:</strong> Ye subscription time-based hai. Aapko limited time ke liye admin panel access milega.
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  <li>Subscription period ke andar aap admin panel use kar sakte hain</li>
                  <li>Time expire hone ke baad admin panel access automatically band ho jayega</li>
                  <li>Access continue karne ke liye subscription renew karni hogi</li>
                  <li>Courses add karne ka option nahi hai - sirf admin panel access</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl shadow-md p-8 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaShieldAlt className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Secure Payment
                </h4>
                <p className="text-sm text-gray-600">
                  Your payment information is encrypted and secure
                </p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-r from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaClock className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Time-Based Access
                </h4>
                <p className="text-sm text-gray-600">
                  Access valid for subscription period only
                </p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-r from-teal-100 to-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUsers className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  10,000+ Subscribers
                </h4>
                <p className="text-sm text-gray-600">
                  Join thousands of satisfied users worldwide
                </p>
              </div>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl shadow-md p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Time expire hone ke baad kya hoga?
                </h4>
                <p className="text-sm text-gray-600">
                  Subscription period khatam hone ke baad admin panel access automatically band ho jayega. Access continue karne ke liye subscription renew karni hogi.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Kya main courses add kar sakta hoon?
                </h4>
                <p className="text-sm text-gray-600">
                  Nahi, ye subscription sirf admin panel access ke liye hai. Courses add karne ka option nahi hai.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Subscription renew kaise karein?
                </h4>
                <p className="text-sm text-gray-600">
                  Subscription expire hone se pehle yahan se renew kar sakte hain. Same plan ya different plan select kar sakte hain.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Kya refund mil sakta hai?
                </h4>
                <p className="text-sm text-gray-600">
                  Time-based subscription hai, isliye refund policy limited hai. Details ke liye support se contact karein.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
