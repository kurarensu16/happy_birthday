import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaGift, FaStar, FaMagic } from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';

const Surprise = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullMessage = "Happy Birthday sa pinaka-mamahal ko, Alliyah my love!!, I hope magkaroon ka ng masayang araw ngayon dahil birthday mo! I love you so much lovee ko, ang tanda mo na hahahahah jk. pero wish ko na sana matupad lahat ng mga wish mo sa buhay. mahal na mahal kita at mag-iingat ka palagi. andito lang ako palagi para sayo, mamahalin kita ng wagas at di kita iiwan. ayun lang mag enjoy ka lang ngayon dahil araw mo to, i loovee youuu so muuuchh!!!";

  useEffect(() => {
    if (currentIndex < fullMessage.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullMessage.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, fullMessage]);

  const handleSurprise = () => {
    setIsRevealed(true);
    setShowConfetti(true);
    
    // Hide confetti after animation
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const confettiPieces = [...Array(50)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute w-3 h-3 rounded-full"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        backgroundColor: ['#FF69B4', '#FFB6C1', '#FFD700', '#FF1493', '#FFC0CB'][Math.floor(Math.random() * 5)],
      }}
      initial={{ y: -100, opacity: 0, scale: 0 }}
      animate={showConfetti ? {
        y: [0, 1000],
        opacity: [1, 0],
        scale: [1, 0],
        rotate: [0, 360],
      } : {}}
      transition={{
        duration: 3,
        delay: Math.random() * 0.5,
        ease: "easeOut",
      }}
    />
  ));

  const floatingElements = [...Array(6)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-400 opacity-70"
      style={{
        left: `${20 + i * 12}%`,
        top: `${25 + i * 10}%`,
      }}
      animate={{
        y: [-20, 20, -20],
        rotate: [0, 180, 360],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 4 + i,
        repeat: Infinity,
        delay: i * 0.3,
        ease: "easeInOut",
      }}
    >
      <FaStar className="text-2xl" />
    </motion.div>
  ));

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-b from-pink-300 to-pink-400 py-20 overflow-hidden">
      {/* Floating Elements Background */}
      {floatingElements}
      
      {/* Confetti Overlay */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-20">
          {confettiPieces}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-poppins font-bold text-white text-shadow-pink mb-6">
            💌 A Special Message For You 💌
          </h2>
          
          <div className="w-24 h-1 bg-white mx-auto rounded-full mb-8" />
          
          <p className="text-xl text-white/90 font-poppins">
            Click the button below to reveal something special! ✨
          </p>
        </motion.div>

        {/* Surprise Button */}
        {!isRevealed && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
            className="mb-12"
          >
            <motion.button
              onClick={handleSurprise}
              className="group relative bg-white text-birthday-pink-500 px-12 py-6 rounded-full text-2xl font-pacifico shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 20px 40px rgba(255, 105, 180, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGift className="inline-block mr-3 text-3xl group-hover:rotate-12 transition-transform duration-300" />
              Click for a Surprise! 🎉
            </motion.button>
          </motion.div>
        )}

        {/* Hidden Message */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 romantic-shadow"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                  className="text-6xl mb-6"
                >
                  💝
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-2xl md:text-3xl font-poppins font-medium text-birthday-pink-600 leading-relaxed mb-8"
                >
                  {displayText}
                  <span className="animate-pulse">|</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="flex justify-center items-center space-x-6"
                >
                  <FaHeart className="text-4xl text-birthday-pink-500 animate-pulse" />
                  <GiSparkles className="text-3xl text-romantic-gold animate-sparkle" />
                  <FaMagic className="text-4xl text-birthday-pink-400 animate-pulse" />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Additional Decorative Elements */}
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
                          { icon: FaHeart, text: "Forever Love", color: "text-birthday-pink-500" },
            { icon: FaStar, text: "You're Perfect", color: "text-romantic-gold" },
            { icon: GiSparkles, text: "My Everything", color: "text-birthday-pink-400" },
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
                <div className="text-lg font-poppins text-white">
                  {item.text}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Surprise;
