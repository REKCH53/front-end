import React, { useState } from "react";
import {
  Car,
  Star,
  Phone,
  Mail,
  Settings,
  Eye,
  EyeOff,
} from "lucide-react";

function Welcome() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // fixed: add loading state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Fake auth handler (replace with Firebase later)
  const handleAuth = async () => {
    setLoading(true);
    try {
      if (isLogin) {
        console.log("Signing in with:", email, password);
        // await signInWithEmailAndPassword(auth, email, password);
      } else {
        console.log("Registering with:", email, password);
        // await createUserWithEmailAndPassword(auth, email, password);
      }
      alert("Success!");
    } catch (error) {
      console.error(error);
      alert("Auth failed. (Stub)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Logo / Header */}
      <div className="flex items-center gap-2 mb-6">
        <Car className="w-8 h-8 text-blue-600" />
        <h1 className="text-2xl font-bold">Welcome to Para!</h1>
      </div>

      {/* Toggle between Login / Register */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setIsLogin(true)}
          className={`px-4 py-2 rounded ${
            isLogin ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className={`px-4 py-2 rounded ${
            !isLogin ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Register
        </button>
      </div>

      {/* Form */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <div className="flex items-center border rounded px-2">
            <Mail className="w-4 h-4 text-gray-500" />
            <input
              type="email"
              className="flex-1 p-2 outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Password</label>
          <div className="flex items-center border rounded px-2">
            <input
              type={showPassword ? "text" : "password"}
              className="flex-1 p-2 outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-2"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-gray-500" />
              ) : (
                <Eye className="w-4 h-4 text-gray-500" />
              )}
            </button>
          </div>
        </div>

        <button
          onClick={handleAuth}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading
            ? "Please wait..."
            : isLogin
            ? "Login"
            : "Register"}
        </button>
      </div>

      {/* Footer icons */}
      <div className="flex gap-6 mt-8 text-gray-600">
        <Star className="w-6 h-6" />
        <Phone className="w-6 h-6" />
        <Settings className="w-6 h-6" />
      </div>
    </div>
  );
}

export default Welcome;
