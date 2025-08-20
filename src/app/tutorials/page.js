"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/navbar';
import { motion } from 'framer-motion';

const TutorialsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const categories = [
    { id: 'video-editing', name: 'Video Editing', color: 'bg-blue-500' },
    { id: '3d-modelling', name: '3D Modelling', color: 'bg-purple-500' },
    { id: 'graphic-design', name: 'Graphic Design', color: 'bg-green-500' },
    { id: 'ai-advertising', name: 'AI Advertising', color: 'bg-red-500' },
  ];

  const tutorials = [
    {
      id: 1,
      title: 'Premiere Pro Basics',
      description: 'Learn the fundamentals of video editing with Adobe Premiere Pro',
      duration: '45 min',
      level: 'Beginner',
      category: 'video-editing',
    },
    {
      id: 2,
      title: 'Blender Character Design',
      description: 'Create stunning 3D characters from scratch',
      duration: '2h 15min',
      level: 'Intermediate',
      category: '3d-modelling',
    },
    {
      id: 3,
      title: 'Photoshop Masterclass',
      description: 'Advanced techniques for professional graphic design',
      duration: '3h 30min',
      level: 'Advanced',
      category: 'graphic-design',
    },
    {
      id: 4,
      title: 'AI-Powered Ad Campaigns',
      description: 'Leverage AI to create high-converting advertisements',
      duration: '1h 20min',
      level: 'Intermediate',
      category: 'ai-advertising',
    },
    {
      id: 5,
      title: 'After Effects Motion Graphics',
      description: 'Create stunning motion graphics and visual effects',
      duration: '1h 45min',
      level: 'Intermediate',
      category: 'video-editing',
    },
    {
      id: 6,
      title: 'Maya Environment Design',
      description: 'Build immersive 3D environments for games and films',
      duration: '2h 45min',
      level: 'Advanced',
      category: '3d-modelling',
    },
    {
      id: 7,
      title: 'Illustrator Vector Art',
      description: 'Master vector illustration for logos and branding',
      duration: '1h 30min',
      level: 'Beginner',
      category: 'graphic-design',
    },
    {
      id: 8,
      title: 'AI Ad Analytics',
      description: 'Measure and optimize your ad performance with AI',
      duration: '50 min',
      level: 'Intermediate',
      category: 'ai-advertising',
    },
  ];

  const filteredTutorials = activeCategory === 'all' 
    ? tutorials 
    : tutorials.filter(tutorial => tutorial.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
    <div className="absolute inset-0 h-auto w-screen flex flex-col justify-center items-center z-50">
        <Navbar classname={"bg-white/60 dark:bg-black/20 backdrop-blur-lg rounded-xl shadow-lg m-4 border border-white/30 dark:border-black/30"} />
      </div>
      

      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-green-300 dark:bg-green-900 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mt-10">
              Master <span className="text-indigo-600 dark:text-indigo-400">Creative Skills</span>
            </h1>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Professional tutorials for video editing, 3D modeling, graphic design, and AI-powered advertising.
            </p>
          </motion.div>
          
 
          <motion.div 
            className="mt-12 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === 'all'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 dark:shadow-indigo-900/30'
                  : 'bg-white text-gray-700 shadow-md hover:shadow-lg dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              All Tutorials
            </button>
            
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                  activeCategory === category.id
                    ? `${category.color} text-white shadow-lg shadow-${category.color.split('-')[1]}-500/30 dark:shadow-${category.color.split('-')[1]}-900/30 cursor-pointer`
                    : 'bg-white text-gray-700 shadow-md hover:shadow-lg dark:bg-gray-800 dark:text-gray-300 cursor-pointer'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </div>
      
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {filteredTutorials.map((tutorial) => {
              const category = categories.find(cat => cat.id === tutorial.category);
              
              return (
                <motion.div
                  key={tutorial.id}
                  className="group"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 group-hover:shadow-2xl h-full flex flex-col">
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-r from-blue-400 to-indigo-600 dark:from-blue-600 dark:to-indigo-800 flex items-center justify-center">
                        <svg className="w-16 h-16 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                          {tutorial.duration}
                        </div>
                      </div>
                      <div className={`absolute top-4 left-4 ${category.color} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                        {category.name}
                      </div>
                    </div>
                    
                    <div className="p-6 flex-grow">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{tutorial.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{tutorial.description}</p>
                      <div className="flex justify-between items-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          tutorial.level === 'Beginner' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                            : tutorial.level === 'Intermediate'
                              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {tutorial.level}
                        </span>
                        <button className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium flex items-center">
                          Start Learning
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    
    </div>
  );
};

export default TutorialsPage;