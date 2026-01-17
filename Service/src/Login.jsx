import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
if(phone.length != 10){
  alert("enter 10 digit mobile no.")
}
else{
    if (loginType === "phone") {
      navigate("/OTP", {
        state: {
          phonenumber: phone,
        },
      });
    } else {
      // Email + password login (API call later)
      console.log("Email login:", { email, password });
    }
  }
};

  return (
    <div className="min-h-screen fixed inset-0 bg-linear-to-r from-white via-sky-100 to-sky-500 flex items-center justify-center z-50 px-4">
      <div className="bg-linear-to-b from-white via-white to-sky-200 w-full max-w-md rounded-2xl shadow-xl p-8 relative">
        
        <h2 className="text-3xl font-semibold text-gray-950 text-center">
          Signup / Login
        </h2>
        <p className="text-gray-500 text-center mt-2">
          Login using phone number or email
        </p>

        {/* Toggle */}
        <div className="flex mt-6 bg-gray-100 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setLoginType("phone")}
            className={`w-1/2 py-2 rounded-lg font-medium transition cursor-pointer ${
              loginType === "phone"
                ? "bg-white text-blue-600 shadow"
                : "text-gray-500"
            }`}
          >
            Phone
          </button>
          <button
            type="button"
            onClick={() => setLoginType("email")}
            className={`w-1/2 py-2 rounded-lg font-medium transition cursor-pointer ${
              loginType === "email"
                ? "bg-white text-blue-600 shadow"
                : "text-gray-500"
            }`}
          >
            Email
          </button>
        </div>

        {/* Form */}
        <form className="mt-6 space-y-5" onSubmit={submitHandler}>
          
          {/* Phone Login */}
          {loginType === "phone" && (
            <div>
              <label className="text-sm text-gray-700">Phone Number</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                placeholder="Enter phone number"
                className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          )}

          {/* Email Login */}
          {loginType === "email" && (
            <>
              <div>
                <label className="text-sm text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter email"
                  className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-sm text-gray-700">Password</label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter password"
                  className="w-full mt-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Forgot Password */}
              <p
                onClick={() => navigate("/forgot")}
                className="text-sm text-blue-600 cursor-pointer hover:underline text-right"
              >
                Forgot password?
              </p>
            </>
          )}

          {/* Submit */}
          <button
            
            className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition cursor-pointer"
          >
            Continue
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-gray-500 text-center mt-6">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/Signup")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
