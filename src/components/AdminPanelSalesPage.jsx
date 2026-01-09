import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaTimes,
  FaRocket,
  FaCrown,
  FaBook,
  FaUsers,
  FaChartLine,
  FaCog,
  FaShieldAlt,
  FaMobileAlt,
  FaCloud,
  FaHeadset,
  FaStar,
  FaArrowRight,
  FaSpinner,
  FaPlay,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
  FaCertificate,
  FaGraduationCap,
} from "react-icons/fa";

export default function AdminPanelSalesPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  // Admin Panel Features
  const features = [
    {
      icon: FaBook,
      title: "Course Management",
      description: "Aap khud courses add kar sakte hain! Create, edit, and manage unlimited courses with videos, materials, and quizzes.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: FaUsers,
      title: "Student Management",
      description: "Track student progress, manage enrollments, and view detailed analytics.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: FaChartLine,
      title: "Analytics Dashboard",
      description: "Get insights into course performance, student engagement, and revenue metrics.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FaSearch,
      title: "Advanced Search",
      description: "Powerful search and filter functionality to find courses, students, and content quickly.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: FaCog,
      title: "Customizable Settings",
      description: "Fully customizable admin panel with settings for branding, payments, and more.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: FaMobileAlt,
      title: "Mobile Responsive",
      description: "Access and manage your LMS from any device - desktop, tablet, or mobile.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: FaCertificate,
      title: "Certificate Generation",
      description: "Automatically generate and issue certificates to students upon course completion.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: FaCloud,
      title: "Cloud Storage",
      description: "Secure cloud storage for all your course materials, videos, and documents.",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  // Pricing Plans for Admin Panel
  const pricingPlans = [
    {
      id: "starter",
      name: "Starter",
      price: 299,
      originalPrice: 499,
      description: "Perfect for small institutions",
      features: [
        "Up to 50 courses",
        "Up to 500 students",
        "Basic analytics",
        "Email support",
        "Mobile responsive",
        "Course management",
        "Student management",
      ],
      notIncluded: [
        "Advanced analytics",
        "Custom branding",
        "Priority support",
        "API access",
      ],
      popular: false,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "professional",
      name: "Professional",
      price: 599,
      originalPrice: 999,
      description: "Most popular for growing businesses",
      features: [
        "Unlimited courses",
        "Unlimited students",
        "Advanced analytics",
        "Priority support",
        "Custom branding",
        "API access",
        "Certificate generation",
        "Cloud storage",
        "Mobile app access",
      ],
      notIncluded: ["White-label solution", "Dedicated support"],
      popular: true,
      color: "from-teal-500 to-cyan-500",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 1299,
      originalPrice: 1999,
      description: "For large organizations",
      features: [
        "Everything in Professional",
        "White-label solution",
        "Dedicated support manager",
        "Custom integrations",
        "On-premise deployment option",
        "SLA guarantee",
        "Training & onboarding",
        "Custom development",
      ],
      notIncluded: [],
      popular: false,
      color: "from-purple-500 to-pink-500",
    },
  ];

  // Benefits Section
  const benefits = [
    {
      icon: FaRocket,
      title: "Quick Setup",
      description: "Get started in minutes with our easy installation process",
    },
    {
      icon: FaShieldAlt,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with regular updates and backups",
    },
    {
      icon: FaHeadset,
      title: "24/7 Support",
      description: "Round-the-clock support to help you whenever you need",
    },
    {
      icon: FaStar,
      title: "Proven Track Record",
      description: "Trusted by 1000+ educational institutions worldwide",
    },
  ];

  // Handle Purchase
  const handlePurchase = async (planId) => {
    setLoading(true);
    setSelectedPlan(planId);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert(`Processing purchase for ${pricingPlans.find(p => p.id === planId)?.name} plan...`);
      // Here you would integrate with your payment API
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 md:px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-cyan-500/10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block mb-6"
            >
              <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-2xl shadow-2xl">
                <FaGraduationCap className="w-12 h-12" />
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              Complete LMS Admin Panel
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-4">
              Buy our powerful admin panel and build your own online learning platform.
            </p>
            <p className="text-lg md:text-xl text-teal-600 font-semibold max-w-3xl mx-auto mb-8">
              ✨ Courses khud add karein, students manage karein, aur apna LMS platform banayein!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                View Pricing
                <FaArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-teal-600 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-teal-500 hover:bg-teal-50 transition-all duration-300 flex items-center gap-2"
              >
                <FaPlay className="w-5 h-5" />
                See Features
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {[
                { number: "1000+", label: "Active Users" },
                { number: "50K+", label: "Courses Created" },
                { number: "99.9%", label: "Uptime" },
                { number: "24/7", label: "Support" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <div className="text-3xl font-bold text-teal-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to build and manage a successful online learning platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className={`bg-gradient-to-r ${feature.color} text-white p-4 rounded-xl w-16 h-16 flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 md:px-6 bg-gradient-to-br from-cyan-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Admin Panel Purchase Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-2">
              One-time payment. Own it forever. No recurring fees. No subscription.
            </p>
            <p className="text-lg text-teal-600 font-semibold max-w-2xl mx-auto">
              Buy karke courses khud add karein - Complete control aapke haath mein!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => {
              const savings = plan.originalPrice - plan.price;
              const savingsPercent = Math.round((savings / plan.originalPrice) * 100);
              
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`relative ${
                    plan.popular ? "lg:scale-105 lg:-mt-4 lg:mb-4" : ""
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <div className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                        <FaStar className="w-3 h-3" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Plan Card */}
                  <div
                    className={`bg-white rounded-2xl shadow-lg border-2 ${
                      plan.popular
                        ? "border-teal-300 shadow-2xl"
                        : "border-gray-200"
                    } overflow-hidden h-full flex flex-col`}
                  >
                    {/* Card Header */}
                    <div className={`bg-gradient-to-r ${plan.color} p-8 text-white relative overflow-hidden`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                      <div className="relative z-10">
                        <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                        <p className="text-white text-opacity-90 mb-4">{plan.description}</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-bold">${plan.price}</span>
                          {plan.originalPrice > plan.price && (
                            <>
                              <span className="text-xl text-white text-opacity-70 line-through">
                                ${plan.originalPrice}
                              </span>
                              <span className="bg-white bg-opacity-20 text-xs font-bold px-2 py-1 rounded">
                                Save {savingsPercent}%
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-white text-opacity-80 mt-2">One-time payment</p>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="p-6 flex-grow">
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-0.5">
                              <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-1 rounded-full">
                                <FaCheck className="w-3 h-3" />
                              </div>
                            </div>
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </li>
                        ))}
                        {plan.notIncluded.map((feature, fIdx) => (
                          <li key={`not-${fIdx}`} className="flex items-start gap-3 opacity-50">
                            <div className="flex-shrink-0 mt-0.5">
                              <FaTimes className="w-3 h-3 text-gray-400" />
                            </div>
                            <span className="text-gray-500 text-sm line-through">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <div className="p-6 pt-0">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handlePurchase(plan.id)}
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
                            Buy Now
                            <FaArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="bg-gradient-to-r from-teal-100 to-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-10 h-10 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-r from-teal-500 to-cyan-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Admin Panel Khareedein Aur Apna LMS Banayein!
            </h2>
            <p className="text-xl text-white text-opacity-90 mb-2">
              One-time payment se admin panel buy karein. Courses khud add karein, students manage karein.
            </p>
            <p className="text-lg text-white text-opacity-80 mb-8">
              No subscription, no monthly fees - Complete ownership!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-teal-600 px-10 py-5 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Get Started Now
              <FaArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
