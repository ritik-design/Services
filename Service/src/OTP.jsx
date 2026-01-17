import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const OTP = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { phonenumber } = location.state || {};

  const [otp, setOtp] = useState("");
  const [fakeOtp, setFakeOtp] = useState(null);

  // Generate OTP
  useEffect(() => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000);
    alert("OTP:",generatedOtp)
    setFakeOtp(generatedOtp);
    console.log("Generated OTP:", generatedOtp);
  }, []);

  if (!phonenumber) {
    return <Navigate to="/Login" replace />;
  }

  const verifyOtp = (e) => {
    e.preventDefault();

    if (otp === fakeOtp.toString()) {
      console.log("Login successful");
      navigate("/");
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen fixed inset-0 bg-linear-to-r from-white via-sky-100 to-sky-500 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-semibold text-center">Verify OTP</h2>

        <p className="text-gray-500 text-center mt-2">
          OTP sent to {phonenumber}
        </p>

        <form className="mt-8 space-y-5" onSubmit={verifyOtp}>
          <div>
            <label className="text-sm">OTP*</label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6 digit OTP"
              className="w-full mt-1 px-4 py-2 border rounded-xl"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-xl"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTP;
