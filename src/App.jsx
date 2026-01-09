import { useState, useEffect } from "react";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import SubscriptionPurchase from "./components/SubscriptionPurchase";
import SuccessPopup from "./components/SuccessPopup";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("login"); // login, dashboard, subscription
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          if (userData && userData.email) {
            setUser(userData);
            setCurrentPage("dashboard");
          }
        } catch (error) {
          console.error("Error parsing user data:", error);
          localStorage.removeItem("user");
        }
      }
    };
    
    checkUser();
    
    // Also check on storage events (for cross-tab sync)
    window.addEventListener('storage', checkUser);
    
    return () => {
      window.removeEventListener('storage', checkUser);
    };
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    // Show logout popup
    setShowLogoutPopup(true);
    
    // Clear data and navigate after popup
    setTimeout(() => {
      localStorage.removeItem("user");
      localStorage.removeItem("subscription");
      setUser(null);
      setCurrentPage("login");
      setShowLogoutPopup(false);
    }, 2500);
  };

  const handleNavigateToSubscription = () => {
    setCurrentPage("subscription");
  };

  const [refreshKey, setRefreshKey] = useState(0);

  const handlePurchaseComplete = (subscription) => {
    setCurrentPage("dashboard");
    // Trigger refresh without logout
    setRefreshKey(prev => prev + 1);
    // Update user state to trigger re-render
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  };

  if (currentPage === "login") {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentPage === "subscription") {
    return (
      <div>
        {/* Simple Header */}
        <div className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">{user?.name}</h2>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={() => setCurrentPage("dashboard")}
                className="text-teal-600 hover:text-teal-700 px-4 py-2 rounded-lg hover:bg-teal-50 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
        <SubscriptionPurchase
          user={user}
          onPurchaseComplete={handlePurchaseComplete}
        />
      </div>
    );
  }

  return (
    <>
      <SuccessPopup
        isOpen={showLogoutPopup}
        onClose={() => setShowLogoutPopup(false)}
        type="logout"
        message="Thank you for using our service. See you soon!"
      />
      <Dashboard
        key={refreshKey}
        user={user}
        onLogout={handleLogout}
        onNavigateToSubscription={handleNavigateToSubscription}
        refreshSubscription={refreshKey}
      />
    </>
  );
}

export default App;
