import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaHeart, FaStar } from 'react-icons/fa';

const PhotoGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Placeholder images - replace with actual photos
  const photos = [
    {
      id: 1,
      src: "./images/iyah1.JPG",
      alt: "alliyah ganda 1",
      caption: "gandaaa"
    },
    {
      id: 2,
      src: "./images/iyah2.jpg",
      alt: "alliyah ganda 2",
      caption: "cuuutieeee"
    },
    {
      id: 3,
      src: "./images/iyah3.jpg",
      alt: "alliyah ganda 3",
      caption: "perpect smile 😊"
    },
    {
      id: 4,
      src: "./images/iyah4.jpg",
      alt: "alliyah ganda 4",
      caption: "hilig ngumuso 😙😙😙"
    },
    {
      id: 5,
      src: "./images/iyah5.jpeg",
      alt: "alliyah ganda 5",
      caption: "my babyy"
    },
    {
      id: 6,
      src: "./images/iyah6.jpeg",
      alt: "alliyah ganda 6",
      caption: "my lovee"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === photos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-b from-pink-200 to-pink-300 py-20">
      {/* Floating Stars Background */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-romantic-gold opacity-60"
          style={{
            left: `${10 + i * 10}%`,
            top: `${15 + i * 8}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut",
          }}
        >
          <FaStar className="text-2xl" />
        </motion.div>
      ))}

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-poppins font-bold text-white text-shadow-pink mb-6">
            My Most Favorite Person!!!.
          </h2>
          
          <div className="w-24 h-1 bg-white mx-auto rounded-full mb-8" />
          
          <p className="text-xl text-white/90 font-poppins">
            Alliyah my Babyy, my Love.
          </p>
        </motion.div>

        {/* Main Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-white rounded-3xl p-6 romantic-shadow">
                <div className="relative group">
                  <img
                    src={photos[currentIndex].src}
                    alt={photos[currentIndex].alt}
                    className="w-full h-80 md:h-96 object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Overlay with caption */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl flex items-end">
                    <div className="p-6 text-white text-center w-full">
                      <h3 className="text-2xl font-sacramento mb-2">
                        {photos[currentIndex].caption}
                      </h3>
                      <div className="flex justify-center space-x-2">
                        <FaHeart className="text-pink-400 animate-pulse" />
                        <FaStar className="text-romantic-gold animate-sparkle" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-birthday-pink-500 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-20"
          >
            <FaChevronLeft className="text-xl" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-birthday-pink-500 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-20"
          >
            <FaChevronRight className="text-xl" />
          </button>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center space-x-4 mt-8">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Photo Counter */}
        <div className="text-white/80 font-poppins mt-6">
          {currentIndex + 1} of {photos.length}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
