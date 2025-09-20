import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setStatus("error");
      setMessage("❌ Please enter credentials.");
      return;
    }

    const isAuthenticated = await login({ email, password });

    if (isAuthenticated) {
      setStatus("success");
      setMessage("✅ Login successful!");
      setTimeout(() => navigate("/"), 800); // redirect to home page on login
    } else {
      setStatus("error");
      setMessage("❌ Invalid credentials. Please register if new.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-100 to-indigo-100 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Login
        </h2>

        {message && (
          <div
            className={`p-3 mb-4 text-sm rounded-md transition-all duration-500 ${
              status === "error"
                ? "bg-red-100 text-red-700 animate-shake"
                : "bg-green-100 text-green-700 animate-fadeIn"
            }`}
            role="alert"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5" noValidate>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email / Name
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              placeholder="Enter email or name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              placeholder="Enter password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>

        {/* Register link for new users */}
        <div className="text-center mt-6 text-sm">
          New user?{" "}
          <Link to="/register" className="text-indigo-600 hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
