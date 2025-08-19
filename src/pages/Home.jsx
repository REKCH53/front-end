import React, { useState } from "react";
import { User, MapPin } from "lucide-react";

function Home({ setCurrentScreen = () => {} }) {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between border-b border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600">Where would you like to go?</p>
        </div>
        <button
          onClick={() => setCurrentScreen("profile")}
          className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all"
        >
          <User className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Map Placeholder */}
      <div className="h-96 bg-gradient-to-br from-yellow-50 to-amber-50 flex items-center justify-center relative border-b border-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Map Ready</h3>
          <p className="text-gray-500">Mapbox integration goes here</p>
          <div className="mt-4 text-xs text-gray-400">
            <p>// Add Mapbox GL JS here</p>
            <p>// Firebase Firestore for real-time locations</p>
          </div>
        </div>

        {/* Mock location indicators */}
        <div className="absolute top-20 left-20 w-3 h-3 bg-green-500 rounded-full shadow-lg animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-red-500 rounded-full shadow-lg animate-pulse"></div>
        <div className="absolute top-40 right-40 w-3 h-3 bg-yellow-500 rounded-full shadow-lg animate-pulse"></div>
      </div>

      {/* Ride Request Card */}
      <div className="p-4">
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-4 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Where to?</h3>
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-gray-50 rounded-2xl">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-4 flex-shrink-0"></div>
              <input
                type="text"
                placeholder="Pick-up location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
              />
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-2xl">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-4 flex-shrink-0"></div>
              <input
                type="text"
                placeholder="Where are you going?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
              />
            </div>
          </div>
          <button
            onClick={() => setCurrentScreen("booking")}
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white py-4 rounded-2xl font-semibold mt-6 hover:from-yellow-500 hover:to-amber-600 transition-all shadow-md hover:shadow-lg"
          >
            Find Ride
          </button>
        </div>

        {/* Recent Places */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent</h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 hover:bg-gray-50 rounded-2xl cursor-pointer transition-all">
              <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center mr-4">
                <MapPin className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Downtown Office</p>
                <p className="text-sm text-gray-500">123 Business Ave</p>
              </div>
            </div>
            <div className="flex items-center p-3 hover:bg-gray-50 rounded-2xl cursor-pointer transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mr-4">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Shopping Mall</p>
                <p className="text-sm text-gray-500">456 Retail St</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;