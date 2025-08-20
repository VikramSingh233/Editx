"use client";

import Navbar from '@/components/navbar';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaCrown, FaRocket, FaLightbulb, FaChartLine } from 'react-icons/fa';

const Pricing = () => {
  const [selectedTier, setSelectedTier] = useState('Pro');
  const [isAnnual, setIsAnnual] = useState(true);

  const subscriptionTiers = {
    Basic: {
      description: 'Perfect for individuals getting started',
      icon: <FaLightbulb className="text-yellow-500 text-2xl" />,
      plans: {
        monthly: { price: 29.99 },
        yearly: { price: 299.99, discount: 'Save 15%' }
      },
      benefits: [
        'Hire Unlimited Basic tier Freelancers',
        
        '24/7 Support',
        
      ],
      color: 'from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30'
    },
    Pro: {
      description: 'Best for professional users',
      icon: <FaChartLine className="text-purple-500 text-2xl" />,
      plans: {
        monthly: { price: 59.99 },
        yearly: { price: 599.99, discount: 'Save 15%' }
      },
      benefits: [
        'Hire Unlimited Pro tier Freelancers',
        
        'Priority Support',
        ,
        'Access to Cancel Subscription at any time'
      ],
      color: 'from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30'
    },
    Advanced: {
      description: 'For enterprises and power users',
      icon: <FaRocket className="text-pink-500 text-2xl" />,
      plans: {
        monthly: { price: 89.99 },
        yearly: { price: 899.99, discount: 'Save 15%' }
      },
      benefits: [
        'Hire Unlimited Advanced tier Freelancers',
        
        '24/7 Calling Support',
        
        'Direct Contact with Admins',
        'Access to Cancel Subscription at any time'
      ],
      color: 'from-pink-100 to-pink-200 dark:from-pink-900/30 dark:to-pink-800/30'
    }
  };

  const handleAddToCart = (plan) => {
    console.log('Added to cart:', plan);
  };

  const handleBuyNow = (plan) => {
    console.log('Buy now:', plan);
  };

  const tierVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-indigo-900/10">
      <Navbar classname={"bg-white/60 dark:bg-black/20 backdrop-blur-lg rounded-xl shadow-lg m-4 border border-white/30 dark:border-black/30"} />
      
      {/* Hero Section */}
      <div className="py-20 px-4 text-center">
        <motion.h1 
          className="text-4xl md:text-6xl mt-10 font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Simple, Transparent Pricing
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Choose the perfect plan for your creative journey. All plans include our core features.
        </motion.p>
      </div>

      {/* Pricing Toggle */}
      <div className="flex justify-center items-center mb-12">
        <div className="flex items-center">
          <span className={`mr-4 font-medium ${!isAnnual ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-16 h-8 flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1 transition-colors"
          >
            <motion.div 
              className={`absolute w-6 h-6 rounded-full ${isAnnual ? 'bg-blue-600' : 'bg-gray-500'}`}
              animate={{ left: isAnnual ? 'calc(100% - 26px)' : '2px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
          </button>
          <div className="ml-4 flex items-center">
            <span className={`font-medium ${isAnnual ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>Annual</span>
            {isAnnual && (
              <span className="ml-2 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full">
                Save 15%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Tier Selection */}
      <div className="flex justify-center gap-4 mb-8 px-4">
        {Object.keys(subscriptionTiers).map((tier) => (
          <button
            key={tier}
            onClick={() => setSelectedTier(tier)}
            className={`relative px-6 py-3 text-lg font-medium rounded-lg transition-all ${
              selectedTier === tier 
                ? 'bg-white dark:bg-gray-800 shadow-lg border border-blue-200 dark:border-blue-900/50 text-blue-600 dark:text-blue-400' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'
            }`}
          >
            {selectedTier === tier && (
              <motion.div
                layoutId="activeTier"
                className="absolute inset-0 bg-blue-100/30 dark:bg-blue-900/20 rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center">
              {subscriptionTiers[tier].icon}
              <span className="ml-2">{tier}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-4 pb-20">
        <AnimatePresence mode='wait'>
          <motion.div
            key={selectedTier}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={tierVariants}
            transition={{ duration: 0.3 }}
          >
            <div className="max-w-4xl mx-auto">
              <div className={`rounded-2xl p-8 shadow-xl transform transition-all duration-300 ${subscriptionTiers[selectedTier].color} border border-gray-100 dark:border-gray-700/50`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
                  <div>
                    <div className="flex items-center">
                      {subscriptionTiers[selectedTier].icon}
                      <h2 className="text-3xl font-bold ml-3 dark:text-white">{selectedTier}</h2>
                      {selectedTier === 'Advanced' && (
                        <span className="ml-3 px-3 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full flex items-center">
                          <FaCrown className="mr-1" /> Popular
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">{subscriptionTiers[selectedTier].description}</p>
                  </div>
                  
                  <div className="mt-6 md:mt-0">
                    <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ${isAnnual 
                        ? subscriptionTiers[selectedTier].plans.yearly.price.toFixed(2) 
                        : subscriptionTiers[selectedTier].plans.monthly.price.toFixed(2)}
                      <span className="text-2xl font-medium text-gray-600 dark:text-gray-300">/{isAnnual ? 'year' : 'month'}</span>
                    </div>
                    {isAnnual && subscriptionTiers[selectedTier].plans.yearly.discount && (
                      <div className="mt-2 text-green-600 dark:text-green-400 font-medium">
                        {subscriptionTiers[selectedTier].plans.yearly.discount}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700/50 pt-8 mb-10">
                  <h3 className="text-xl font-bold mb-6 dark:text-white">What's included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subscriptionTiers[selectedTier].benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <FaCheck className="text-blue-600 dark:text-blue-400 text-xs" />
                          </div>
                        </div>
                        <div className="ml-3">
                          <p className="text-gray-700 dark:text-gray-300">{benefit}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* <button
                    onClick={() => handleAddToCart(selectedTier)}
                    className="flex-1 py-4 rounded-xl font-medium bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-2 border-blue-200 dark:border-blue-900/50 hover:bg-blue-50 dark:hover:bg-gray-700/50 transition-all"
                  >
                    Add to Cart
                  </button> */}
                  <button
                    onClick={() => handleBuyNow(selectedTier)}
                    className="flex-1 py-4 rounded-xl font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Feature Comparison */}
        {/* <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Compare Plans</h2>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700/50">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700/50">
                  <th className="py-6 px-6 text-left font-semibold text-gray-700 dark:text-gray-300">Features</th>
                  <th className="py-6 px-6 text-center font-semibold text-gray-500 dark:text-gray-400">Basic</th>
                  <th className="py-6 px-6 text-center font-semibold text-blue-600 dark:text-blue-400">Pro</th>
                  <th className="py-6 px-6 text-center font-semibold text-pink-600 dark:text-pink-400">Advanced</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Storage', '5GB', '25GB', 'Unlimited'],
                  ['Support', 'Email', 'Priority', '24/7 VIP'],
                  ['Analytics', 'Basic', 'Advanced', 'Advanced+'],
                  ['Custom Domain', '✕', '✕', '✓'],
                  ['Dedicated Manager', '✕', '✕', '✓'],
                  ['API Access', 'Limited', 'Full', 'Full'],
                  ['Team Members', '1', '5', 'Unlimited'],
                  ['Export Options', 'Basic', 'Advanced', 'All Formats'],
                ].map(([feature, ...plans], index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700/20' : ''}>
                    <td className="py-4 px-6 font-medium text-gray-700 dark:text-gray-300">{feature}</td>
                    {plans.map((plan, planIndex) => (
                      <td key={planIndex} className="py-4 px-6 text-center">
                        {plan === '✓' ? (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30">
                            <FaCheck className="text-green-600 dark:text-green-400" />
                          </div>
                        ) : plan === '✕' ? (
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700">
                            <span className="text-gray-400">✕</span>
                          </div>
                        ) : (
                          <span className="text-gray-700 dark:text-gray-300">{plan}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div> */}

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: "Can I switch plans later?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated based on your billing cycle."
              },
              {
                question: "Do you offer discounts for non-profits?",
                answer: "Absolutely! We offer special pricing for non-profit organizations. Contact our sales team for more information."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards including Visa, Mastercard, American Express, and PayPal."
              },
              {
                question: "Is there a free trial available?",
                answer: "Yes, we offer a 14-day free trial for all our plans. No credit card required to start your trial."
              },
              {
                question: "Can I cancel my subscription?",
                answer: "You can cancel anytime. Your subscription will remain active until the end of your current billing period."
              },
              {
                question: "How secure is my data?",
                answer: "We take security seriously. All data is encrypted at rest and in transit. We also perform regular security audits."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-lg font-bold mb-3 text-blue-600 dark:text-blue-400">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creative professionals who use our platform to power their creative journey.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:bg-gray-100 transition-all">
              Start Free Trial
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all">
              Contact Sales
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Pricing;