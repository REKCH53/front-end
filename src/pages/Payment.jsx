// ...existing code...
import React, { useState } from "react";
import { ChevronLeft, CreditCard, Wallet, Star, Phone } from "lucide-react";

const Payment = ({ setCurrentScreen = () => {} }) => {
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      details: "**** **** **** 1234",
      color: "text-blue-600",
    },
    {
      id: "gcash",
      name: "GCash",
      icon: Wallet,
      details: "₱1,250 available",
      color: "text-green-600",
    },
    {
      id: "cash",
      name: "Cash",
      icon: Wallet,
      details: "Pay driver directly",
      color: "text-gray-600",
    },
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // Simulate payment processing (replace with real integration)
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setCurrentScreen("home");
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center border-b border-gray-100">
        <button
          onClick={() => setCurrentScreen("booking")}
          className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Payment</h1>
      </div>

      <div className="p-4">
        {/* Trip Summary */}
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Standard Ride</span>
              <span className="text-gray-900">₱180.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Service Fee</span>
              <span className="text-gray-900">₱25.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">VAT (12%)</span>
              <span className="text-gray-900">₱24.60</span>
            </div>
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-xl text-gray-900">₱229.60</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                    selectedPayment === method.id
                      ? "bg-yellow-50 border-yellow-400 shadow-md"
                      : "bg-gray-50 border-transparent hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className={`w-6 h-6 mr-4 ${method.color}`} />
                    <div>
                      <p className="font-medium text-gray-900">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.details}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Driver Info */}
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Driver</h3>
          <div className="flex items-center">
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center mr-4 shadow-md">
              <span className="text-white font-bold text-lg">MJ</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Michael Johnson</p>
              <div className="flex items-center mt-1">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-sm text-gray-600">4.8 • Toyota Vios • ABC-123</span>
              </div>
            </div>
            <button className="p-3 bg-green-100 rounded-2xl hover:bg-green-200 transition-all">
              <Phone className="w-5 h-5 text-green-600" />
            </button>
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white py-4 rounded-2xl font-semibold hover:from-yellow-500 hover:to-amber-600 transition-all shadow-md hover:shadow-lg disabled:opacity-50"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Processing Payment...
            </div>
          ) : (
            "Confirm Payment"
          )}
        </button>
      </div>
    </div>
  );
};

export default Payment;
// ...existing code...