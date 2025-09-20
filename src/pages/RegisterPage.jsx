import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState("");
  const navigate = useNavigate();
  const [redirectCountdown, setRedirectCountdown] = useState(3);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!fullname || !email || !contact || !password) {
      setStatus("error");
      setMessage("⚠ All fields are required!");
      return;
    }

    const result = await register({ fullname, email, contact, password });

    if (result.success) {
      setStatus("success");
      setMessage(`✅ Account created successfully! Redirecting to login in ${redirectCountdown}...`);
    } else {
      setStatus("error");
      setMessage(`❌ ${result.message}`);
    }
  };

  // Redirect countdown and navigate on success
  useEffect(() => {
    if (status === "success") {
      if (redirectCountdown === 0) {
        navigate("/login");
      } else {
        const timer = setTimeout(() => {
          setRedirectCountdown((c) => c - 1);
          setMessage(`✅ Account created successfully! Redirecting to login in ${redirectCountdown}...`);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [redirectCountdown, status, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-pink-100 to-yellow-100 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-lg rounded-lg p-6 sm:p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
          Create Account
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

        <form onSubmit={handleRegister} className="space-y-5" noValidate>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
              placeholder="Enter Full Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
              placeholder="Enter Email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
              placeholder="Enter Contact Number"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none transition"
              placeholder="Create Password"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === "success"} // disable button on success to avoid multiple submits
            className="w-full py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition disabled:opacity-50"
          >
            Create Account
          </button>
        </form>
        <div className="text-center mt-6 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-600 hover:underline">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
