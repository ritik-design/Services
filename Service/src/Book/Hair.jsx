import React from "react";
import {
  FaUser,
  FaPhone,
  FaCalendarAlt,
  FaClock,
  FaCut,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hair = () => {
   const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/HairSuccesful");
   
    console.log("Hair booking submitted");
  };
 return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-white via-blue-300 to-blue-800 px-4">
      
      {/* Wrapper */}
      <div className="w-full max-w-2xl relative">
        
        {/* Header with Image */}
        <div className="flex items-center gap-6 mb-6">
          <img
            src="/Hair.png"
            alt="Haircut"
            className="w-28 h-auto rounded-full"
          />

          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Book a Haircut & Styling
            </h2>
            <p className="text-gray-600">
              Get a fresh new look!
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name */}
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                placeholder="+1 (987) 654-3210"
                required
                className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="date"
                  required
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="relative">
                <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="time"
                  required
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Service */}
            <div className="relative">
              <FaCut className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                required
                className="w-full pl-11 pr-4 py-3 border rounded-lg text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Service</option>
                <option>Haircut</option>
                <option>Hair Styling</option>
                <option>Beard Trim</option>
                <option>Haircut + Beard</option>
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

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 mt-4">
            We will contact you to confirm your appointment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hair;
