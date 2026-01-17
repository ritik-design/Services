import React from "react";
import { FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Forgot = () => {
  const handleSubmit = (e) => {
    // e.preventDefault();
    console.log("Forgot password form submitted");
    // 👉 call backend API here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-blue-200 px-4">
      
      {/* Card */}
      <div className="w-full max-w-100 bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden">
        
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <img
            src="/Logo.png"
            alt="Logo"
            className="h-10 cursor-pointer"
          />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Forgot Password?
        </h2>

        <p className="text-sm text-gray-500 mb-6">
          Enter your email and we’ll send you a reset link.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="relative mb-5">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email"
              autoComplete="email"
              required
              className="w-full pl-11 pr-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition cursor-pointer"
          >
            Submit
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline cursor-pointer"
          >
            Log in
          </Link>
        </p>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-blue-100 to-transparent rounded-b-2xl" />
      </div>
    </div>
  );
};

export default Forgot;
