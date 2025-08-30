import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaMusic } from 'react-icons/fa';

const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef(null);

  
  const musicUrl = "./audio/song.mp3"; // 
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      audioRef.current.muted = false;
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5, type: "spring" }}
        className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-pink-200"
      >
        {/* Hidden Audio Element */}
        <audio
          ref={audioRef}
          src={musicUrl}
          onEnded={handleAudioEnded}
          preload="auto"
        />
        
        <div className="flex items-center space-x-4">
          {/* Music Icon */}
          <div className="text-birthday-pink-500 text-2xl">
            <FaMusic />
          </div>
          
          {/* Play/Pause Button */}
          <motion.button
            onClick={togglePlay}
            className="bg-birthday-pink-500 text-white p-3 rounded-full hover:bg-birthday-pink-600 transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </motion.button>
          
          {/* Volume Control */}
          <div className="flex items-center space-x-2">
            <motion.button
              onClick={toggleMute}
              className="text-birthday-pink-500 hover:text-birthday-pink-600 transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
            >
              {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
            </motion.button>
            
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 h-2 bg-pink-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #FF69B4 0%, #FF69B4 ${volume * 100}%, #E5E7EB ${volume * 100}%, #E5E7EB 100%)`
              }}
            />
          </div>
        </div>
        
        {/* Status Text */}
        <div className="text-center mt-2">
          <span className="text-xs text-birthday-pink-500 font-poppins">
            {isPlaying ? "Now Playing" : "Click to Play"}
          </span>
        </div>
      </motion.div>
      
      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #FF69B4;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #FF69B4;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default BackgroundMusic;
