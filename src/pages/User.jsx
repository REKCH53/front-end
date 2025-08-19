// ...existing code...
import React from "react";
import {
  ChevronLeft,
  History,
  CreditCard,
  Bell,
  Shield,
  Settings,
  Mail,
  Phone,
  Star,
  LogOut,
} from "lucide-react";

const User = ({
  setCurrentScreen = () => {},
  user = {},
  signOut = () => {},
  loading = false,
}) => {
  const menuItems = [
    { icon: History, label: "Trip History", color: "text-yellow-600" },
    { icon: CreditCard, label: "Payment Methods", color: "text-green-600" },
    { icon: Bell, label: "Notifications", color: "text-blue-600" },
    { icon: Shield, label: "Privacy & Safety", color: "text-red-600" },
    { icon: Settings, label: "Settings", color: "text-gray-600" },
  ];

  const initials =
    user?.displayName?.split(" ").map((n) => n[0]).join("") || "JD";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center border-b border-gray-100">
        <button
          onClick={() => setCurrentScreen("home")}
          className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Profile</h1>
      </div>

      <div className="p-4">
        {/* User Info Card */}
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center mr-4 shadow-md">
              <span className="text-white text-2xl font-bold">{initials}</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">
                {user?.displayName || "John Doe"}
              </h2>
              <div className="flex items-center mt-2">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-gray-600">
                  {user?.rating || "4.9"} rating
                </span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-600">{user?.trips || 127} trips</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center p-4 bg-gray-50 rounded-2xl">
              <Mail className="w-5 h-5 text-gray-500 mr-3" />
              <span className="text-sm text-gray-600 truncate">
                {user?.email || "john@example.com"}
              </span>
            </div>
            {user?.phone && (
              <div className="flex items-center p-4 bg-gray-50 rounded-2xl">
                <Phone className="w-5 h-5 text-gray-500 mr-3" />
                <span className="text-sm text-gray-600">{user.phone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 text-center border border-gray-100 shadow-sm">
            <p className="text-2xl font-bold text-yellow-500">
              {user?.trips || 127}
            </p>
            <p className="text-sm text-gray-600">Total Trips</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-gray-100 shadow-sm">
            <p className="text-2xl font-bold text-green-500">₱15,240</p>
            <p className="text-sm text-gray-600">Total Spent</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-gray-100 shadow-sm">
            <p className="text-2xl font-bold text-blue-500">
              {user?.rating || "4.9"}
            </p>
            <p className="text-sm text-gray-600">Rating</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  /* placeholder handler — wire up navigation if needed */
                }}
                className="w-full flex items-center p-5 hover:bg-gray-50 transition-all border-b border-gray-100 last:border-b-0"
              >
                <Icon className={`w-5 h-5 mr-4 ${item.color}`} />
                <span className="text-gray-900 font-medium flex-1 text-left">
                  {item.label}
                </span>
                <ChevronLeft className="w-4 h-4 text-gray-400 rotate-180" />
              </button>
            );
          })}

          {/* Sign Out Button */}
          <button
            onClick={signOut}
            disabled={loading}
            className="w-full flex items-center p-5 hover:bg-red-50 transition-all text-red-600 disabled:opacity-50"
          >
            <LogOut className="w-5 h-5 mr-4" />
            <span className="font-medium flex-1 text-left">
              {loading ? "Signing out..." : "Sign Out"}
            </span>
            <ChevronLeft className="w-4 h-4 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default User;
// ...existing code...