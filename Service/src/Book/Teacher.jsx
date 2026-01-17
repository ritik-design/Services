import React from "react";
import {
  FaUser,
  FaPhone,
  FaCalendarAlt,
  FaClock,
  FaBook,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Teacher = () => {
   const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/TeacherSuccesful");
   
    console.log("Teacher booking submitted");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-white via-blue-100 to-blue-300 px-4">
      
      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="flex items-center gap-6 mb-6">
          {/* Illustration placeholder */}
        <img src="/image4.png" alt="Logo" className="h-20" />

          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Book a Tuition Teacher
            </h2>
            <p className="text-gray-500">
              Study offline at Home
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name */}
          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              placeholder="+91 98765 43210"
              required
              className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                required
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="relative">
              <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="time"
                required
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="relative">
            <FaBook className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              required
              className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600"
            >
              <option value="">Select Subject</option>
              <option>Mathematics</option>
              <option>Science</option>
              <option>English</option>
              <option>Computer Science</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition cursor-pointer"
          >
            Confirm Booking
          </button>
        </form>

        {/* Footer Text */}
        <p className="text-center text-sm text-gray-500 mt-4">
          We will contact you to confirm your appointment.
        </p>
      </div>
    </div>
  );
};

export default Teacher;
