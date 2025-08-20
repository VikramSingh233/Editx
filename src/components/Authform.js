import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { AuroraBackground } from "./ui-first-background";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useRouter } from "next/navigation";

export default function AuthForm({ onClose }) {
  const [isSignup, setIsSignup] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [enteredCaptcha, setEnteredCaptcha] = useState("");

 const router = useRouter()
  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const handleToggle = () => {
    setIsSignup(!isSignup);
  };

  return (
    <AuroraBackground>
    <div className="flex justify-center items-center max-w-screen max-h-screen min-w-screen min-h-screen  backdrop-blur-sm ">
      
      <motion.div
        className="relative bg-white dark:bg-gray-900 p-8  rounded-2xl shadow-2xl w-[30%] border-1 border-sky-50 border-solid"
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: '0 20px 40px rgba(14, 165, 233, 0.15)'
        }}
        initial={{ rotateX: -90, opacity: 0, scale: 0.8 }}
        animate={{ rotateX: 0, opacity: 1, scale: 1 }}
        exit={{ rotateX: 90, opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4, type: 'spring' }}
      >
      {!isSignup && <DotLottieReact
      src="https://lottie.host/7cdae3d3-76bd-4573-b2d6-8b09e521bda4/JFwtjLTKU6.lottie"
      loop
      autoplay
    />} 
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 p-2 rounded-full shadow-lg bg-sky-50 cursor-pointer transition-colors"
        >
          <X className="w-6 h-6 text-sky-600" />
        </button>

        <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-sky-700 to-sky-400 bg-clip-text text-transparent">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        {isSignup ? (
          <form className="space-y-2">
            <div className="grid gap-2">
             
              <input 
                type="email" 
                placeholder="Email" 
                className="input-field"
                required 
              />
            
              <input 
                type="password" 
                placeholder="Password" 
                className="input-field"
                required 
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-white mb-2">Profile Picture</label>
                <input 
                  type="file" 
                  className="w-full text-sm text-gray-700 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100" 
                  required 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 dark:text-white mb-2">Role</label>
                <select className="dark:text-white border-1 px-2 py-2  border-sky-100 rounded focus:ring-sky-500 w-full ">
                  <option value="freelancer" className="dark:text-white text-black bg-gray-200 dark:bg-gray-800">As a Freelancer</option>
                  <option value="hire"  className="dark:text-white text-black bg-gray-200 dark:bg-gray-800">Hire a Freelancer</option>
                </select>
              </div>

              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  required 
                  className="w-4 h-4 text-gray-600 border-2 border-sky-300 rounded  focus:ring-sky-500" 
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-white">I accept all terms & policies</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-sky-500 text-white py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
            >
              Get Started
            </motion.button>
          </form>
        ) : (
          <form className="space-y-4">
            <div className="grid gap-4">
              <input 
                type="email" 
                placeholder="Email" 
                className="input-field"
                required 
              />
              <input 
                type="password" 
                placeholder="Password" 
                className="input-field"
                required 
              />

              <div className="flex items-center justify-between bg-sky-50 dark:bg-gray-700 p-3 rounded-lg">
                <span className="font-mono text-2xl font-bold text-gray-700 dark:text-white tracking-wider">
                  {captcha}
                </span>
                <button
                  type="button"
                  onClick={() => setCaptcha(generateCaptcha())}
                  className="text-gray-600 dark:text-white hover:text-gray-800 dark:hover:text-white text-sm font-medium flex items-center"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 mr-1" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  >
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                  </svg>
                  Refresh
                </button>
              </div>
              <input
                type="text"
                placeholder="Enter Captcha"
                className="input-field"
                required
                onChange={(e) => setEnteredCaptcha(e.target.value)}
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-sky-500 text-white py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
              
            >
              Continue to Dashboard
            </motion.button>




          </form>
        )}

        <p className="text-center mt-6 text-gray-700 dark:text-white">
          {isSignup ? "Already registered?" : "New here?"}{" "}
          <button 
            onClick={handleToggle}
            className="font-semibold hover:text-gray-900 hover:dark:text-gray-200 cursor-pointer underline underline-offset-4"
          >
            {isSignup ? "Sign in instead" : "Create an account"}
          </button>
        </p>
      </motion.div>
    </div>

    </AuroraBackground>
  );
}

