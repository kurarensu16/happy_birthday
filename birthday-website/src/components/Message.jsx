import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaStar } from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';

const Message = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullMessage = "Happy Birthday sa pinaka-mamahal ko, Alliyah my love!!, I hope magkaroon ka ng masayang araw ngayon dahil birthday mo! I love you so much lovee ko, ang tanda mo na hahahahah jk. Pero wish ko na sana matupad lahat ng mga wish mo sa buhay. Mahal na mahal kita at mag-iingat ka palagi. Andito lang ako palagi para sayo, mamahalin kita ng wagas at di kita iiwan. Ayun lang mag enjoy ka lang ngayon dahil araw mo to, i loovee youuu so muuuchh!!!";

  useEffect(() => {
    if (currentIndex < fullMessage.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullMessage.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, fullMessage]);

  const floatingHearts = [...Array(6)].map((_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-400 opacity-70"
      style={{
        left: `${15 + i * 12}%`,
        top: `${20 + i * 8}%`,
      }}
      animate={{
        y: [-15, 15, -15],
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
      <FaHeart className="text-2xl" />
    </motion.div>
  ));

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-b from-pink-100 to-pink-200 py-20">
      {/* Floating Hearts Background */}
      {floatingHearts}
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-pacifico text-birthday-pink-500 mb-6 text-shadow-pink">
            💌 A Special Message For You 💌
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-pink-300 to-pink-500 mx-auto rounded-full mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 romantic-shadow"
        >
          <div className="text-2xl md:text-3xl font-sacramento text-birthday-pink-600 leading-relaxed mb-8">
            {displayText}
            <span className="animate-pulse">|</span>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: currentIndex >= fullMessage.length ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center items-center space-x-4"
          >
            <GiSparkles className="text-3xl text-romantic-gold animate-sparkle" />
            <FaStar className="text-2xl text-romantic-gold animate-sparkle" />
            <FaHeart className="text-3xl text-birthday-pink-500 animate-pulse" />
          </motion.div>
        </motion.div>

        {/* Additional Romantic Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: FaHeart, text: "Love", color: "text-birthday-pink-500" },
            { icon: FaStar, text: "Magic", color: "text-romantic-gold" },
            { icon: GiSparkles, text: "Joy", color: "text-birthday-pink-400" },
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
              <div className="text-lg font-poppins text-birthday-pink-600">
                {item.text}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Message;
