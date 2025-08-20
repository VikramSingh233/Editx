"use client";
import React, { useState } from 'react';
import Link from 'next/link';
// import AuthForm from "@/components/Authform";
// import HomeIcon from '@mui/icons-material/Home';
const Navbar = ({classname}) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
    // const [showAuthForm, setShowAuthForm] = useState(false);
    // const [authType, setAuthType] = useState("signup");
    

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav className={`absolute top-0 left-0 right-0 flex justify-between items-center p-4 md:px-8 
      
      transition-colors duration-300 ` + classname}>
      
      {/* Company Logo */}
      <div className="flex items-center">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/000/390/524/original/modern-company-logo-design-vector.jpg" 
          alt="Company Logo" 
          className="h-10 w-auto" 
        />
      </div>

      {/* Navigation Links */}
      <div className="flex md:gap-8 gap-4">
        <Link href="/" className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 
          dark:hover:text-indigo-400 transition-colors md:font-medium text-sm">
          Home
        </Link>
        <Link href="/services" className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 
          dark:hover:text-indigo-400 transition-colors md:font-medium text-sm">
          Services
        </Link>
        <Link href="/pricing" className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 
          dark:hover:text-indigo-400 transition-colors md:font-medium text-sm">
          Pricing
        </Link>
        <Link href="/tutorials" className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 
          dark:hover:text-indigo-400 transition-colors md:font-medium text-sm">
          Tutorials
        </Link>
        <Link href="/contacts" className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 
          dark:hover:text-indigo-400 transition-colors md:font-medium text-sm">
          Contact Us
        </Link>
       
      </div>

      {/* Right Section */}
      <div className="flex items-center md:gap-6 gap-1">
        {/* Theme Toggle */}
        {/* <button
        onClick={() => {
                setAuthType("signup");
                setShowAuthForm(true);
              }}
        className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors md:font-medium text-sm cursor-pointer">
          Login
        </button> */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          {isDarkTheme ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        
      </div>
      
    </nav>
  );
};

export default Navbar;