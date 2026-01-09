import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaCrown,
  FaRocket,
  FaStar,
  FaArrowRight,
  FaSpinner,
} from "react-icons/fa";
import PaymentForm from "./PaymentForm";
import SuccessPopup from "./SuccessPopup";

export default function SubscriptionPurchase({ user, onPurchaseComplete }) {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedPlanData, setSelectedPlanData] = useState(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [purchaseDetails, setPurchaseDetails] = useState(null);

  const plans = [
    {
      id: "monthly",
      name: "Monthly",
      icon: FaRocket,
      price: { monthly: 99, yearly: 999 },
      description: "Perfect for trying out",
      duration: { monthly: "1 Month", yearly: "12 Months" },
      features: [
        "Full admin panel access",
        "Unlimited courses",
        "Student management",
        "Basic analytics",
        "Email support",
      ],
      popular: false,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "quarterly",
      name: "Quarterly",
      icon: FaStar,
      price: { monthly: 89, yearly: 899 },
      description: "Best value",
      duration: { monthly: "3 Months", yearly: "12 Months" },
      features: [
        "Everything in Monthly",
        "Priority support",
        "Advanced analytics",
        "Certificate generation",
      ],
      popular: true,
      color: "from-teal-500 to-cyan-500",
    },
    {
      id: "yearly",
      name: "Yearly",
      icon: FaCrown,
      price: { monthly: 79, yearly: 799 },
      description: "Maximum savings",
      duration: { monthly: "12 Months", yearly: "12 Months" },
      features: [
        "Everything in Quarterly",
        "24/7 priority support",
        "Custom branding",
        "API access",
        "Save 20%",
      ],
      popular: false,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const calculateExpiryDate = (planId, cycle) => {
    const expiryDate = new Date();
    if (planId === "monthly") {
      expiryDate.setMonth(expiryDate.getMonth() + (cycle === "monthly" ? 1 : 12));
    } else if (planId === "quarterly") {
      expiryDate.setMonth(expiryDate.getMonth() + (cycle === "monthly" ? 3 : 12));
    } else if (planId === "yearly") {
      expiryDate.setMonth(expiryDate.getMonth() + 12);
    }
    return expiryDate.toISOString().split("T")[0];
  };

  const handlePurchaseClick = (planId) => {
    console.log("handlePurchaseClick called with:", planId);
    const plan = plans.find((p) => p.id === planId);
    if (!plan) {
      console.error("Plan not found!");
      return;
    }
    const price = billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly;
    console.log("Setting plan data:", { plan: plan.name, price, planId });
    setSelectedPlanData({ plan: plan.name, price, planId });
    setShowPaymentForm(true);
    console.log("Payment form state set to true");
  };

  const handlePaymentSuccess = (paymentData) => {
    const plan = plans.find((p) => p.id === selectedPlanData.planId);
    const startDate = new Date().toISOString().split("T")[0];
    const expiryDate = calculateExpiryDate(selectedPlanData.planId, billingCycle);

    const subscription = {
      plan: plan.name,
      price: selectedPlanData.price,
      startDate: startDate,
      expiryDate: expiryDate,
      billingCycle: billingCycle,
    };

    // Save to localStorage
    localStorage.setItem("subscription", JSON.stringify(subscription));

    setShowPaymentForm(false);
    setSelectedPlanData(null);
    
    // Show success popup with details
    setPurchaseDetails({
      Plan: plan.name,
      Price: `$${selectedPlanData.price}`,
      "Expiry Date": new Date(expiryDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
    setShowSuccessPopup(true);

    // Navigate back to dashboard after popup
    setTimeout(() => {
      if (onPurchaseComplete) {
        onPurchaseComplete(subscription);
      }
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Subscription Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select a plan to get access to the LMS admin panel
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const currentPrice =
              billingCycle === "monthly"
                ? plan.price.monthly
                : plan.price.yearly;
            const expiryDate = calculateExpiryDate(plan.id, billingCycle);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative ${
                  plan.popular ? "lg:scale-105 lg:-mt-4 lg:mb-4" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div
                  className={`bg-white rounded-2xl shadow-lg border-2 ${
                    plan.popular
                      ? "border-teal-300 shadow-2xl"
                      : "border-gray-200"
                  } overflow-hidden h-full flex flex-col`}
                >
                  {/* Header */}
                  <div
                    className={`bg-gradient-to-r ${plan.color} p-6 text-white relative overflow-hidden`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="bg-white bg-opacity-20 p-3 rounded-xl">
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <p className="text-white text-opacity-90 text-sm">
                        {plan.description}
                      </p>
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
                  </div>

                  {/* Features */}
                  <div className="p-6 flex-grow">
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-1 rounded-full">
                              <FaCheck className="w-3 h-3" />
                            </div>
                          </div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="p-6 pt-0">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        console.log("Purchase button clicked for plan:", plan.id);
                        handlePurchaseClick(plan.id);
                      }}
                      className={`w-full py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                        plan.popular
                          ? "bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
                          : `bg-gradient-to-r ${plan.color} hover:opacity-90`
                      } cursor-pointer`}
                    >
                      Purchase Now
                      <FaArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Payment Form Modal */}
      <PaymentForm
        isOpen={showPaymentForm && selectedPlanData !== null}
        onClose={() => {
          console.log("Closing payment form");
          setShowPaymentForm(false);
          setSelectedPlanData(null);
        }}
        plan={selectedPlanData?.plan || ""}
        price={selectedPlanData?.price || 0}
        onSuccess={handlePaymentSuccess}
      />

      {/* Success Popup */}
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        type="purchase"
        message="Your subscription has been activated successfully!"
        details={purchaseDetails}
      />

      {/* Success Popup */}
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        type="purchase"
        message="Your subscription has been activated successfully!"
        details={purchaseDetails}
      />
    </div>
  );
}
