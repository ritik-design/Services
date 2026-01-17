import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa";

const TeacherSuccesful = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // trigger animation on page load
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-white via-sky-100 to-blue-200 flex items-center justify-center px-4">
      
      <div
        className={`bg-white rounded-2xl shadow-xl p-10 w-full max-w-2xl text-center
        transform transition-all duration-700 ease-out
        ${animate ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        
        {/* ✅ Green Tick */}
        <div
          className={`mx-auto mb-6 flex items-center justify-center w-20 h-20 rounded-full bg-green-500
          transform transition-all duration-700 ease-out
          ${animate ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        >
          <FaCheck className="text-white text-3xl" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900">
          Booking Successful
        </h1>

        <p className="mt-3 text-gray-600">
          Your appointment has been booked successfully!
        </p>

        {/* Info Card */}
        <div className="mt-6 bg-gray-50 rounded-xl p-6 text-left shadow-sm">
          <div className="flex items-center gap-4">
            <img
              src="/image4.png"
              alt="Teacher"
              className="w-14 h-14 rounded-full"
            />
            <div>
              <p className="font-semibold text-gray-800">Personal Teacher</p>
              <p className="text-sm text-gray-500">
                We will contact you shortly.
              </p>
            </div>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default TeacherSuccesful;
