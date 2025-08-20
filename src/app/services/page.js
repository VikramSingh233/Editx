"use client";
import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/navbar";
import { motion, AnimatePresence } from "framer-motion";
import { FaVideo, FaRobot, FaCube, FaPaintBrush, FaMagic, FaAd, FaFilm, FaStar } from "react-icons/fa";

const Services = () => {
  const serviceRefs = {
    videoediting: useRef(null),
    aiad: useRef(null),
    threed: useRef(null),
    graphic: useRef(null),
    motion: useRef(null),
    advertisment: useRef(null),
    animation: useRef(null)
  };

  const [activeService, setActiveService] = useState("videoediting");
  const [isSticky, setIsSticky] = useState(false);

  const scrollToRef = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      id: "videoediting",
      title: "Video Editing",
      icon: <FaVideo className="text-blue-500 text-2xl" />,
      color: "bg-gradient-to-br from-blue-500 to-indigo-600",
      features: [
        "Professional editing for commercials, social media, and films",
        "Color grading and correction",
        "Motion graphics integration",
        "Audio enhancement and sound design",
        "Multi-camera editing",
        "4K and 8K resolution support"
      ],
      freelancers: [
        { name: "Alex Johnson", rating: 4.9, projects: 127 },
        { name: "Maria Garcia", rating: 5.0, projects: 84 },
        { name: "Samuel Chen", rating: 4.8, projects: 156 }
      ]
    },
    {
      id: "aiad",
      title: "AI Advertisements",
      icon: <FaRobot className="text-purple-500 text-2xl" />,
      color: "bg-gradient-to-br from-purple-500 to-fuchsia-600",
      features: [
        "AI-powered ad campaign creation",
        "Predictive audience targeting",
        "Automated A/B testing",
        "Real-time performance analytics",
        "Dynamic ad content generation",
        "ROI optimization algorithms"
      ],
      freelancers: [
        { name: "David Kim", rating: 4.7, projects: 92 },
        { name: "Sophia Patel", rating: 4.9, projects: 68 },
        { name: "James Wilson", rating: 5.0, projects: 115 }
      ]
    },
    {
      id: "threed",
      title: "3D Modelling",
      icon: <FaCube className="text-amber-500 text-2xl" />,
      color: "bg-gradient-to-br from-amber-500 to-orange-600",
      features: [
        "Character and environment modeling",
        "Product visualization",
        "Architectural rendering",
        "3D printing optimization",
        "Game asset creation",
        "Realistic texturing and shading"
      ],
      freelancers: [
        { name: "Ethan Davis", rating: 4.8, projects: 142 },
        { name: "Olivia Brown", rating: 4.9, projects: 97 },
        { name: "Liam Martinez", rating: 5.0, projects: 203 }
      ]
    },
    {
      id: "graphic",
      title: "Graphic Designing",
      icon: <FaPaintBrush className="text-green-500 text-2xl" />,
      color: "bg-gradient-to-br from-green-500 to-teal-600",
      features: [
        "Logo and brand identity design",
        "Marketing collateral creation",
        "Social media graphics",
        "Packaging design",
        "Illustration and digital art",
        "Typography and layout design"
      ],
      freelancers: [
        { name: "Emma Taylor", rating: 4.9, projects: 178 },
        { name: "Noah Anderson", rating: 5.0, projects: 132 },
        { name: "Ava Thomas", rating: 4.7, projects: 95 }
      ]
    },
    {
      id: "motion",
      title: "Motion Graphics",
      icon: <FaMagic className="text-pink-500 text-2xl" />,
      color: "bg-gradient-to-br from-pink-500 to-rose-600",
      features: [
        "Animated explainer videos",
        "Title sequences and transitions",
        "Logo animations",
        "Kinetic typography",
        "Visual effects integration",
        "3D motion design"
      ],
      freelancers: [
        { name: "Mia Jackson", rating: 5.0, projects: 121 },
        { name: "Lucas White", rating: 4.8, projects: 87 },
        { name: "Isabella Harris", rating: 4.9, projects: 156 }
      ]
    },
    {
      id: "advertisment",
      title: "Advertisement",
      icon: <FaAd className="text-red-500 text-2xl" />,
      color: "bg-gradient-to-br from-red-500 to-orange-600",
      features: [
        "Campaign strategy development",
        "Multi-platform ad creation",
        "Copywriting and messaging",
        "Performance tracking and analysis",
        "Influencer marketing",
        "Social media advertising"
      ],
      freelancers: [
        { name: "Benjamin Clark", rating: 4.9, projects: 105 },
        { name: "Charlotte Lewis", rating: 4.7, projects: 78 },
        { name: "Mason Walker", rating: 5.0, projects: 142 }
      ]
    },
    {
      id: "animation",
      title: "3D Animation",
      icon: <FaFilm className="text-indigo-500 text-2xl" />,
      color: "bg-gradient-to-br from-indigo-500 to-violet-600",
      features: [
        "Character animation",
        "Visual storytelling",
        "Rigging and skinning",
        "Motion capture integration",
        "Special effects animation",
        "Cinematic camera work"
      ],
      freelancers: [
        { name: "Harper Allen", rating: 4.8, projects: 134 },
        { name: "Evelyn Scott", rating: 5.0, projects: 98 },
        { name: "Logan King", rating: 4.9, projects: 167 }
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Sticky navigation logic
      setIsSticky(window.scrollY > 200);
      
      // Active section detection
      const scrollPosition = window.scrollY + 200;
      
      for (const [id, ref] of Object.entries(serviceRefs)) {
        if (ref.current) {
          const sectionTop = ref.current.offsetTop;
          const sectionHeight = ref.current.offsetHeight;
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveService(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
      <Navbar classname={"bg-white/90 dark:bg-black/20 backdrop-blur-lg rounded-xl shadow-lg m-4 border border-white/30 dark:border-black/30 z-50"} />
      
      {/* Hero Section */}
      <div className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-green-300 dark:bg-green-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        
        <div className="relative max-w-7xl mx-auto text-center mt-10">
          <motion.h1 
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Creative <span className="text-indigo-600 dark:text-indigo-400">Services</span> for Modern Brands
          </motion.h1>
          
          <motion.p 
            className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Professional creative services to elevate your brand and engage your audience. 
            Connect with top freelancers in video, design, and 3D.
          </motion.p>
          
          <motion.button
            onClick={() => scrollToRef(serviceRefs.videoediting)}
            className="mt-10 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Explore Services
          </motion.button>
        </div>
      </div>
      
      {/* Sticky Services Navigation */}
      <div className={`sticky top-0 z-40 transition-all duration-300 ${isSticky ? 'py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md shadow-md' : 'py-2 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex space-x-1 sm:space-x-4 justify-center">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => {
                  setActiveService(service.id);
                  scrollToRef(serviceRefs[service.id]);
                }}
                className={`flex flex-col items-center px-4 py-2 rounded-lg min-w-max transition-all ${
                  activeService === service.id
                    ? `${service.color} text-white shadow-lg`
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="mb-1">{service.icon}</div>
                <span className="text-sm font-medium">{service.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Services Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {services.map((service) => (
          <section 
            key={service.id}
            ref={serviceRefs[service.id]}
            className="py-16"
          >
            <motion.div 
              className="mb-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center mb-4">
                <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center text-white`}>
                  {service.icon}
                </div>
                <h2 className="ml-4 text-3xl font-bold text-gray-900 dark:text-white">{service.title}</h2>
              </div>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Professional {service.title.toLowerCase()} services tailored to your creative needs
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Service Features</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, index) => (
                      <motion.li 
                        key={index}
                        className="flex items-start"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <svg className="w-3 h-3 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          </div>
                        </div>
                        <p className="ml-3 text-gray-700 dark:text-gray-300">{feature}</p>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
              
              <div>
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Top Freelancers</h3>
                  <div className="space-y-6">
                    {service.freelancers.map((freelancer, index) => (
                      <motion.div 
                        key={index}
                        className="flex items-center p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                            {freelancer.name.charAt(0)}
                          </div>
                        </div>
                        <div className="ml-4 flex-grow">
                          <h4 className="font-medium text-gray-900 dark:text-white">{freelancer.name}</h4>
                          <div className="flex items-center mt-1">
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <FaStar key={i} className={i < Math.floor(freelancer.rating) ? "fill-current" : "text-gray-300 dark:text-gray-600"} />
                              ))}
                            </div>
                            <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">{freelancer.rating}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">{freelancer.projects} projects</p>
                          <button className="mt-2 px-3 py-1 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                            Hire
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>
      
      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Creative Project?
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto mb-8">
              Join thousands of clients who have transformed their ideas into reality with our creative services.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition-all">
                Find a Freelancer
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all">
                Post a Project
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold mr-3">
                EX
              </div>
              <span className="text-xl font-bold">EditX</span>
            </div>
            <p className="text-gray-400">
              Connecting creative talent with businesses worldwide.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><button className="text-gray-400 hover:text-white transition">Video Editing</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Graphic Design</button></li>
              <li><button className="text-gray-400 hover:text-white transition">3D Modeling</button></li>
              <li><button className="text-gray-400 hover:text-white transition">AI Advertising</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><button className="text-gray-400 hover:text-white transition">About Us</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Careers</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Blog</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Contact</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><button className="text-gray-400 hover:text-white transition">Terms of Service</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Privacy Policy</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Cookie Policy</button></li>
              <li><button className="text-gray-400 hover:text-white transition">Copyright Notice</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} EditX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Services;