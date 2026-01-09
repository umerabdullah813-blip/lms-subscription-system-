import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCreditCard,
  FaLock,
  FaUser,
  FaCalendarAlt,
  FaTimes,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

export default function PaymentForm({
  isOpen,
  onClose,
  plan,
  price,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    billingAddress: "",
    city: "",
    zipCode: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Format card number (add spaces every 4 digits)
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\s/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();
      setFormData({ ...formData, [name]: formatted });
    }
    // Format expiry date (MM/YY)
    else if (name === "expiryDate") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1/$2")
        .substring(0, 5);
      setFormData({ ...formData, [name]: formatted });
    }
    // Format CVV (max 3 digits)
    else if (name === "cvv") {
      const formatted = value.replace(/\D/g, "").substring(0, 3);
      setFormData({ ...formData, [name]: formatted });
    }
    // Format zip code (max 5 digits)
    else if (name === "zipCode") {
      const formatted = value.replace(/\D/g, "").substring(0, 5);
      setFormData({ ...formData, [name]: formatted });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, "").length < 16) {
      newErrors.cardNumber = "Please enter a valid 16-digit card number";
    }

    if (!formData.cardName || formData.cardName.length < 3) {
      newErrors.cardName = "Please enter cardholder name";
    }

    if (!formData.expiryDate || formData.expiryDate.length < 5) {
      newErrors.expiryDate = "Please enter expiry date (MM/YY)";
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      newErrors.cvv = "Please enter CVV";
    }

    if (!formData.billingAddress) {
      newErrors.billingAddress = "Please enter billing address";
    }

    if (!formData.city) {
      newErrors.city = "Please enter city";
    }

    if (!formData.zipCode || formData.zipCode.length < 5) {
      newErrors.zipCode = "Please enter valid zip code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      if (onSuccess) {
        onSuccess({
          ...formData,
          plan,
          price,
        });
      }
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={onClose}
          />
          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8"
            >
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-6 rounded-t-2xl flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                  <FaCreditCard className="w-6 h-6" />
                  <div>
                    <h2 className="text-2xl font-bold">Payment Details</h2>
                    <p className="text-sm text-white text-opacity-90">
                      {plan} Plan - ${price}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white hover:bg-opacity-20 rounded-lg"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <div className="max-h-[calc(90vh-120px)] overflow-y-auto">
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* Card Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <FaCreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        maxLength={19}
                        className={`w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border-2 ${
                          errors.cardNumber
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-200 focus:border-teal-300"
                        } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                      />
                    </div>
                    {errors.cardNumber && (
                      <p className="text-red-600 text-sm mt-1">{errors.cardNumber}</p>
                    )}
                  </div>

                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="cardName"
                        placeholder="John Doe"
                        value={formData.cardName}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border-2 ${
                          errors.cardName
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-200 focus:border-teal-300"
                        } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                      />
                    </div>
                    {errors.cardName && (
                      <p className="text-red-600 text-sm mt-1">{errors.cardName}</p>
                    )}
                  </div>

                  {/* Expiry and CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="expiryDate"
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          maxLength={5}
                          className={`w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border-2 ${
                            errors.expiryDate
                              ? "border-red-300 focus:border-red-500"
                              : "border-gray-200 focus:border-teal-300"
                          } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                        />
                      </div>
                      {errors.expiryDate && (
                        <p className="text-red-600 text-sm mt-1">{errors.expiryDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <div className="relative">
                        <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={handleChange}
                          maxLength={3}
                          className={`w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border-2 ${
                            errors.cvv
                              ? "border-red-300 focus:border-red-500"
                              : "border-gray-200 focus:border-teal-300"
                          } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                        />
                      </div>
                      {errors.cvv && (
                        <p className="text-red-600 text-sm mt-1">{errors.cvv}</p>
                      )}
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Billing Address
                    </label>
                    <input
                      type="text"
                      name="billingAddress"
                      placeholder="123 Main Street"
                      value={formData.billingAddress}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-gray-50 rounded-xl border-2 ${
                        errors.billingAddress
                          ? "border-red-300 focus:border-red-500"
                          : "border-gray-200 focus:border-teal-300"
                      } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                    />
                    {errors.billingAddress && (
                      <p className="text-red-600 text-sm mt-1">{errors.billingAddress}</p>
                    )}
                  </div>

                  {/* City and Zip Code */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder="New York"
                        value={formData.city}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-gray-50 rounded-xl border-2 ${
                          errors.city
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-200 focus:border-teal-300"
                        } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                      />
                      {errors.city && (
                        <p className="text-red-600 text-sm mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Zip Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="10001"
                        value={formData.zipCode}
                        onChange={handleChange}
                        maxLength={5}
                        className={`w-full px-4 py-3 bg-gray-50 rounded-xl border-2 ${
                          errors.zipCode
                            ? "border-red-300 focus:border-red-500"
                            : "border-gray-200 focus:border-teal-300"
                        } focus:ring-2 focus:ring-teal-50 focus:outline-none transition-all`}
                      />
                      {errors.zipCode && (
                        <p className="text-red-600 text-sm mt-1">{errors.zipCode}</p>
                      )}
                    </div>
                  </div>

                  {/* Security Note */}
                  <div className="bg-teal-50 border-2 border-teal-200 rounded-xl p-4 flex items-start gap-3">
                    <FaLock className="w-5 h-5 text-teal-600 mt-0.5" />
                    <p className="text-sm text-teal-700">
                      Your payment information is encrypted and secure. We never store your card details.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4 pt-4 pb-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <FaSpinner className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <FaCheckCircle className="w-5 h-5" />
                          Pay ${price}
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
