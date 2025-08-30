import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaStar, FaFire, FaMagic } from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';

const Ending = ({ yourName = "Your Love" }) => {
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    // Show fireworks after component mounts
    const timer = setTimeout(() => setShowFireworks(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const fireworks = [...Array(12)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute"
      style={{
        left: `${20 + (i % 4) * 20}%`,
        top: `${30 + Math.floor(i / 4) * 20}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={showFireworks ? {
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
        rotate: [0, 360],
      } : {}}
      transition={{
        duration: 2,
        delay: i * 0.2,
        repeat: Infinity,
        repeatDelay: 1,
        ease: "easeOut",
      }}
    >
      <FaFire className="text-4xl text-romantic-gold" />
    </motion.div>
  ));

  const sparkles = [...Array(20)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute w-2 h-2 bg-romantic-gold rounded-full"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
        y: [0, -20, 0],
      }}
      transition={{
        duration: 2,
        delay: Math.random() * 2,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
        ease: "easeInOut",
      }}
    />
  ));

  const floatingHearts = [...Array(8)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute text-birthday-pink-400 opacity-80"
      style={{
        left: `${15 + i * 10}%`,
        top: `${20 + i * 8}%`,
      }}
      animate={{
        y: [-25, 25, -25],
        rotate: [0, 180, 360],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 5 + i,
        repeat: Infinity,
        delay: i * 0.3,
        ease: "easeInOut",
      }}
    >
      <FaHeart className="text-3xl" />
    </motion.div>
  ));

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-b from-pink-400 to-pink-600 py-20 overflow-hidden">
      {/* Background Elements */}
      {floatingHearts}
      {sparkles}
      
      {/* Fireworks Overlay */}
      {showFireworks && (
        <div className="absolute inset-0 pointer-events-none z-20">
          {fireworks}
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* Main Love Message */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
            className="text-8xl md:text-9xl mb-8 animate-pulse-glow"
          >
            💖
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-6xl md:text-8xl font-poppins font-bold text-white text-shadow-pink mb-8"
          >
            I Love You 💖
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-3xl md:text-4xl font-poppins font-semibold text-white/90 mb-12"
          >
            With all my heart and soul ✨
          </motion.div>
        </motion.div>

        {/* Signature Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
          className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/30"
        >
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="text-2xl md:text-3xl font-poppins font-semibold text-white mb-6"
            >
              From {yourName} 😏😏💖
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="text-lg md:text-xl font-poppins text-white/90 leading-relaxed"
            >
              Thank you for being the most wonderful person in my life, Alliyah. 
              Every day with you is a gift, and I cherish every moment we share together. 
              Mahal na mahal kita at mag-iingat ka palagi. Andito lang ako palagi para sayo! 🌟
            </motion.div>
          </div>
        </motion.div>

        {/* Final Decorative Elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {[
            { icon: FaHeart, text: "Forever", color: "text-birthday-pink-300" },
            { icon: FaStar, text: "Always", color: "text-romantic-gold" },
            { icon: GiSparkles, text: "Together", color: "text-birthday-pink-200" },
            { icon: FaMagic, text: "Love", color: "text-birthday-pink-400" },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className={`text-4xl ${item.color} mb-2`}>
                <item.icon />
              </div>
              <div className="text-lg font-poppins text-white/80">
                {item.text}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-16 text-center"
        >
          <div className="w-32 h-1 bg-white/50 mx-auto rounded-full mb-6" />
          <div className="text-white/60 font-poppins">
            Made with 💖 for my most special person, Alliyah my Babyy, my Love.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Ending;
