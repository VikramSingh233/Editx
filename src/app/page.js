"use client";

import { AuroraBackground } from "@/components/ui-first-background";
import { TextGenerateEffect } from "@/components/text-effect-front";
import Link from "next/link";
import Image from "next/image";
import { VelocityScroll } from "@/components/magicui/scroll-based-velocity";
import { CardDemo } from "@/components/bgoverlaycard";
import Navbar from "@/components/navbar";
import { Marquee } from "@/components/magicui/marquee";
import ReviewCard from "@/components/reviewcard";
import { useState, useEffect } from "react";
import { IconCloud } from "@/components/magicui/icon-cloud";
import AuthForm from "@/components/Authform";
import { useRouter } from "next/navigation";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { WobbleCard } from "@/components/wobblecard";
import { TypewriterEffect } from "@/components/typewritereffect";
import { motion } from "framer-motion";
import { FaRocket, FaLightbulb, FaChartLine, FaUsers, FaVideo, FaPaintBrush, FaCube, FaRobot } from "react-icons/fa";

export default function Home() {
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [authType, setAuthType] = useState("signup");
  const router = useRouter();
  
  const services = [
    {
      title: "Video Editing",
      icon: <FaVideo className="text-blue-500 text-3xl" />,
      description: "Professional video editing services for all your content needs",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Graphic Designing",
      icon: <FaPaintBrush className="text-purple-500 text-3xl" />,
      description: "Stunning visual designs for branding and marketing",
      color: "from-purple-500 to-fuchsia-600"
    },
    {
      title: "3D Modeling",
      icon: <FaCube className="text-amber-500 text-3xl" />,
      description: "Create immersive 3D models for any project",
      color: "from-amber-500 to-orange-600"
    },
    {
      title: "AI Advertising",
      icon: <FaRobot className="text-emerald-500 text-3xl" />,
      description: "AI-powered advertising solutions for maximum impact",
      color: "from-emerald-500 to-teal-600"
    }
  ];

  const stats = [
    { value: "500+", label: "Freelancers", icon: <FaUsers className="text-indigo-500" /> },
    { value: "10k+", label: "Projects", icon: <FaLightbulb className="text-amber-500" /> },
    { value: "95%", label: "Satisfaction", icon: <FaChartLine className="text-emerald-500" /> },
    { value: "24/7", label: "Support", icon: <FaRocket className="text-blue-500" /> }
  ];

  const reviews = [
    {
      name: "Alice Johnson",
      username: "@alice_designs",
      body: "EditX transformed my freelance career. I've doubled my income since joining!",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5
    },
    {
      name: "Michael Chen",
      username: "@michael3d",
      body: "The platform is intuitive and the projects are high quality. Highly recommend!",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5
    },
    {
      name: "Sophia Rodriguez",
      username: "@sophia_creates",
      body: "As a graphic designer, I've found my best clients through EditX. Game changer!",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 4
    },
    {
      name: "David Wilson",
      username: "@david_edits",
      body: "The AI advertising tools are revolutionary. My campaigns perform 3x better now.",
      img: "https://randomuser.me/api/portraits/men/54.jpg",
      rating: 5
    },
    {
      name: "Emma Thompson",
      username: "@emma_motion",
      body: "The tutorials are top-notch. I learned advanced techniques that boosted my portfolio.",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900/20 -z-10" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-4000"></div>
      
      <AuroraBackground className="h-screen w-screen">
        <div className="absolute inset-0 flex flex-col justify-center items-center">
          <Navbar classname={"bg-white/60 dark:bg-black/20 backdrop-blur-lg rounded-xl shadow-lg m-4 border border-white/30 dark:border-black/30"} />
          
          {showAuthForm && (
            <div className="z-50 fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
              <AuthForm type={authType} onClose={() => setShowAuthForm(false)} />
            </div>
          )}

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <TypewriterEffect 
              words={[
                { text: "Welcome ", className: "text-gray-950 dark:text-white" },
                { text: "to ", className: "text-gray-950 dark:text-white" },
                { text: "EditX", className: "text-blue-600 dark:text-blue-400 animate-pulse" },
              ]} 
              className="mb-6"
            />
            
            <TextGenerateEffect 
              words="Where talent meets opportunity—hire, create and thrive in video, design, & 3D." 
              className="max-w-2xl md:text-xl text-center text-lg font-medium text-gray-800 dark:text-gray-200 mt-4" 
            />
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <ShinyButton
              onClick={() => {
                setAuthType("signup");
                setShowAuthForm(true);
              }}
              className="rounded-xl px-8 py-4 text-xl font-bold border-2 border-gray-900 dark:border-gray-200 dark:text-white shadow-lg hover:shadow-xl transition-all"
            >
              Join As Freelancer
            </ShinyButton>

            <ShinyButton
              onClick={() => {
                setAuthType("signup");
                setShowAuthForm(true);
              }}
              className="rounded-xl px-8 py-4 text-xl font-bold border-2 border-gray-900 dark:border-gray-200 dark:text-white shadow-lg hover:shadow-xl transition-all"
            >
              Hire Freelancer
            </ShinyButton>
          </motion.div>
        </div>
      </AuroraBackground>
      <div className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Our <span className="text-blue-600 dark:text-blue-400">Creative Services</span>
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Explore our professional services tailored to bring your creative vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">{service.description}</p>
                  <button 
                    onClick={() => router.push(`/${service.title.toLowerCase().replace(' ', '-')}`)}
                    className="text-blue-600 dark:text-blue-400 font-medium flex items-center group-hover:underline"
                  >
                    Explore Service
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

  
      <div className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white dark:bg-gray-700/50 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-600">
                  <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <WobbleCard
              containerClassName="col-span-1 lg:col-span-2 h-full bg-gradient-to-br from-blue-600 to-indigo-700 min-h-[400px]"
              className=""
            >
              <div className="max-w-md">
                <h2 className="text-left text-3xl font-bold tracking-tight text-white">
                  More than 500 Freelancers are using EditX
                </h2>
                <p className="mt-4 text-left text-lg text-blue-100">
                  Join a thriving community of creative professionals. EditX connects you with clients worldwide and provides the tools to grow your freelance business.
                </p>
                <ShinyButton
                  onClick={() => {
                    setAuthType("signup");
                    setShowAuthForm(true);
                  }}
                  className="mt-6 rounded-xl px-6 py-3 font-bold border-2 border-blue-900 text-blue-600 cursor-pointer transition-all"
                >
                  Join As Freelancer
                </ShinyButton>
              </div>
              <Image
                src="/freelancer-collab.png"
                width={500}
                height={500}
                alt="Freelancers collaborating"
                className="absolute -right-10 lg:-right-[15%] -bottom-10 object-contain rounded-2xl"
              />
            </WobbleCard>
            
            <WobbleCard containerClassName="col-span-1 min-h-[400px] bg-gradient-to-br from-purple-600 to-fuchsia-700">
              <div className="max-w-xs">
                <h2 className="text-left text-2xl font-bold tracking-tight text-white">
                  World's first AI-powered creative platform
                </h2>
                <p className="mt-4 text-left text-lg text-purple-100">
                  EditX combines human creativity with AI efficiency to deliver unprecedented results in advertising and content creation.
                </p>
              </div>
              <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-fuchsia-400 rounded-full filter blur-3xl opacity-30" />
            </WobbleCard>
            
            <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-gradient-to-br from-amber-500 to-orange-600 min-h-[400px]">
              <div className="max-w-2xl">
                <h2 className="text-left text-3xl font-bold tracking-tight text-white">
                  Grow your creative career with EditX
                </h2>
                <p className="mt-4 text-left text-lg text-amber-100 max-w-xl">
                  Whether you're just starting or are an experienced professional, EditX provides the resources, community, and opportunities to take your career to the next level.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <ShinyButton
                    onClick={() => router.push("/tutorials")}
                    className="rounded-xl px-6 py-3 font-bold border-2 border-white text-amber-600"
                  >
                    Explore Tutorials
                  </ShinyButton>
                  <ShinyButton
                    onClick={() => router.push("/services")}
                    className="rounded-xl px-6 py-3 font-bold bg-transparent border-2 border-white text-white hover:bg-white/10"
                  >
                    Browse Services
                  </ShinyButton>
                </div>
              </div>
              <Image
                src="/career-growth.png"
                width={500}
                height={500}
                alt="Career growth"
                className="absolute -right-10 md:-right-[10%] -bottom-10 object-contain rounded-2xl"
              />
            </WobbleCard>
          </div>
        </div>
      </div>

      <div className="py-12 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Skills You Can <span className="text-blue-600 dark:text-blue-400">Master</span> with Us
          </motion.h2>
          <VelocityScroll 
            className="mb-20" 
            children={[
              "Video Editing", "Motion Graphics", "Visual Effects", "Color Grading", 
              "Graphic Design", "Brand Identity", "UI/UX Design", "Illustration", 
              "3D Modeling", "Character Design", "Environment Art", "Animation", 
              "AI Advertising", "Marketing Strategy", "Content Creation", "Social Media"
            ]} 
          />
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-indigo-900/10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              What Our <span className="text-blue-600 dark:text-blue-400">Clients Say</span>
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Join thousands of satisfied freelancers and clients who have transformed their creative workflows
            </p>
          </motion.div>

          <div className="mb-16">
            <h3 className="text-center text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-8">
              Customer Reviews
            </h3>
            
            <Marquee pauseOnHover className="[--duration:20s]">
              {reviews.map((review, index) => (
                <ReviewCard key={index} {...review} />
              ))}
            </Marquee>

            <Marquee reverse pauseOnHover className="[--duration:20s] mt-8">
              {reviews.slice(0, 3).map((review, index) => (
                <ReviewCard key={index + reviews.length} {...review} />
              ))}
            </Marquee>
          </div>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Creative Journey?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Join EditX today and unlock a world of opportunities for freelancers and clients alike.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <ShinyButton
                onClick={() => {
                  setAuthType("signup");
                  setShowAuthForm(true);
                }}
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition-all"
              >
                Get Started Free
              </ShinyButton>
              <ShinyButton
                onClick={() => router.push("/services")}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all"
              >
                Explore Services
              </ShinyButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://static.vecteezy.com/system/resources/previews/000/390/524/original/modern-company-logo-design-vector.jpg" 
                alt="Company Logo" 
                className="h-12 w-auto mr-3" 
              />
              <span className="text-xl font-bold">EditX</span>
            </div>
            <p className="text-gray-400">
              The premier platform connecting creative talent with global opportunities.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><button onClick={() => router.push("/video-editing")} className="text-gray-400 hover:text-white transition">Video Editing</button></li>
              <li><button onClick={() => router.push("/graphic-designing")} className="text-gray-400 hover:text-white transition">Graphic Design</button></li>
              <li><button onClick={() => router.push("/3d-modeling")} className="text-gray-400 hover:text-white transition">3D Modeling</button></li>
              <li><button onClick={() => router.push("/ai-advertising")} className="text-gray-400 hover:text-white transition">AI Advertising</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><button onClick={() => router.push("/tutorials")} className="text-gray-400 hover:text-white transition">Tutorials</button></li>
              <li><button onClick={() => router.push("/blog")} className="text-gray-400 hover:text-white transition">Blog</button></li>
              <li><button onClick={() => router.push("/community")} className="text-gray-400 hover:text-white transition">Community</button></li>
              <li><button onClick={() => router.push("/support")} className="text-gray-400 hover:text-white transition">Support</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} EditX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}