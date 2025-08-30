import React from 'react';
import { motion } from 'framer-motion';
import { FaBirthdayCake, FaHeart, FaStar } from 'react-icons/fa';

const Hero = ({ herName = "Alliyah" }) => {
  const floatingElements = [
    { icon: FaBirthdayCake, delay: 0, color: "text-birthday-pink-400" },
    { icon: FaHeart, delay: 0.5, color: "text-birthday-pink-500" },
    { icon: FaStar, delay: 1, color: "text-romantic-gold" },
    { icon: FaHeart, delay: 1.5, color: "text-birthday-pink-300" },
    { icon: FaStar, delay: 2, color: "text-romantic-gold" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden birthday-gradient">
      {/* Floating Background Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute text-4xl ${element.color} opacity-60`}
          style={{
            left: `${20 + index * 15}%`,
            top: `${30 + index * 10}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        >
          <element.icon />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-poppins font-bold text-white text-shadow-pink mb-6">
            Happy Birthday, {herName}! 🎂💖
          </h1>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, type: "spring" }}
            className="text-2xl md:text-3xl font-poppins font-semibold text-white mb-8"
          >
            ✨ Today is your special day! ✨
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-lg md:text-xl text-white/90 font-poppins"
          >
            Let's make it unforgettable! 🎈🎉
          </motion.div>
        </motion.div>


      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
