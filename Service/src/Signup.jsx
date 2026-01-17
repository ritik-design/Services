import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  // fake OTP generator
  const sendOtp = () => {
    if (mobile.length !== 10) {
      alert("Enter valid 10-digit mobile number");
      return;
    }
    const fakeOtp = Math.floor(100000 + Math.random() * 900000);
    console.log("OTP:", fakeOtp); // for testing
    setGeneratedOtp(fakeOtp);
    setOtpSent(true);
    alert("OTP sent (check console)");
  };

  const verifyOtp = () => {
    if (Number(otp) === generatedOtp) {
      setOtpVerified(true);
      alert("OTP verified successfully");
      Navigate('/')
    } else {
      alert("Invalid OTP");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup successful");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-white via-sky-100 to-sky-300 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 relative">

        <h2 className="text-2xl font-semibold text-gray-800">Sign Up</h2>
        <p className="text-sm text-gray-500 mb-6">Create your account</p>

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="relative mb-4">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full pl-11 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400"
            />
          </div>

          {/* Email */}
          <div className="relative mb-4">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full pl-11 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400"
            />
          </div>

          {/* Mobile + OTP Button */}
          <div className="relative mb-4">
            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full pl-11 pr-28 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400"
            />
            <button
              type="button"
              onClick={sendOtp}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-sky-600 text-white px-3 py-1 rounded-md text-sm"
            >
              Send OTP
            </button>
          </div>

        
          {otpSent && (
            <div className="flex gap-2 mb-4">
              <input
                type="number"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400"
              />
              <button
                type="button"
                onClick={verifyOtp}
                className="bg-green-600 text-white px-4 rounded-lg"
              >
                Verify
              </button>
            </div>
          )}

          {/* Password */}
          <div className="relative mb-6">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              className="w-full pl-11 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!otpVerified}
            className={`w-full py-3 rounded-lg font-medium transition
              ${otpVerified
                ? "bg-sky-600 hover:bg-sky-700 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          Already have an account?
          <Link to="/login" className="text-sky-600 ml-1 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
