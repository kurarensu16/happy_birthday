import React from 'react';
import Hero from './components/Hero';
import PhotoGallery from './components/PhotoGallery';
import Surprise from './components/Surprise';
import Ending from './components/Ending';
import BackgroundMusic from './components/BackgroundMusic';

function App() {
  // You can customize these names
  const herName = "Alliyah"; // Replace with her actual name
  const yourName = "babyy mo"; // Replace with your name

  return (
    <div className="App">
      {/* Hero Section */}
      <Hero herName={herName} />
      
      {/* Photo Gallery Section */}
      <PhotoGallery />
      
      {/* Surprise Section */}
      <Surprise />
      
      {/* Ending Section */}
      <Ending yourName={yourName} />
      
      {/* Background Music Player */}
      <BackgroundMusic />
    </div>
  );
}

export default App;
