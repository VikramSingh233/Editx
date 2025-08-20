"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function AuthForm() {
  const [isSignup, setIsSignup] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [enteredCaptcha, setEnteredCaptcha] = useState("");

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const handleToggle = () => {
    setIsSignup(!isSignup);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <motion.div
        className="bg-white p-8 rounded-lg shadow-2xl w-96"
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          {isSignup ? "Sign Up" : "Login"}
        </h2>

        {isSignup ? (
          // Signup Form
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="input-box" required />
            <input type="email" placeholder="Email" className="input-box" required />
            <input type="number" placeholder="Phone Number" className="input-box" required />
            <input type="password" placeholder="Password" className="input-box" required />
            
            {/* Profile Picture Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Profile Picture</label>
              <input type="file" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm" required />
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Role</label>
              <select className="input-box">
                <option value="freelancer">As a Freelancer</option>
                <option value="hire">Hire a Freelancer</option>
              </select>
            </div>

            {/* Terms & Policy */}
            <div className="flex items-center">
              <input type="checkbox" required className="mr-2" />
              <span className="text-sm">I accept all terms & policies</span>
            </div>

            <button className="btn-primary">Sign Up</button>
          </form>
        ) : (
          // Login Form
          <form className="space-y-4">
            <input type="email" placeholder="Email" className="input-box" required />
            <input type="password" placeholder="Password" className="input-box" required />

            {/* Captcha */}
            <div className="flex items-center justify-between">
              <span className="bg-gray-300 text-gray-700 px-4 py-2 font-bold">{captcha}</span>
              <button
                type="button"
                className="text-blue-500 underline"
                onClick={() => setCaptcha(generateCaptcha())}
              >
                Refresh Captcha
              </button>
            </div>
            <input
              type="text"
              placeholder="Enter Captcha"
              className="input-box"
              required
              onChange={(e) => setEnteredCaptcha(e.target.value)}
            />

            <button className="btn-primary">Login</button>
          </form>
        )}

        {/* Toggle Between Login & Signup */}
        <p className="text-center mt-4">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button className="text-blue-500 underline" onClick={handleToggle}>
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
