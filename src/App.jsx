import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';
import WelcomeIntro from './components/WelcomeIntro';

// Section Components
import Hero from './components/sections/Hero';
import StarOfTheDay from './components/sections/StarOfTheDay';
import PremiumGallery from './components/sections/PremiumGallery';
import Admire from './components/sections/Admire';
import OpenLetter from './components/sections/OpenLetter';
import MuseumOfHer from './components/sections/MuseumOfHer';
import Celebration from './components/sections/Celebration';
import WhyTodayIsSpecial from './components/sections/WhyTodayIsSpecial';
import FinalEnding from './components/sections/FinalEnding';

import { birthdayData } from './config/birthdayData';

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [audio] = useState(new Audio(birthdayData.musicUrl));

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    audio.loop = true;
    if (musicPlaying) {
      audio.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audio.pause();
    }
    return () => audio.pause();
  }, [musicPlaying, audio]);

  // When intro completes, optionally start music automatically if browser allows
  const handleIntroComplete = () => {
    setIntroComplete(true);
    setMusicPlaying(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark text-slate-100' : 'text-slate-900'}`}>
      <CustomCursor />
      <MouseTrail />

      <AnimatePresence mode="wait">
        {!introComplete ? (
          <WelcomeIntro key="intro" onComplete={handleIntroComplete} />
        ) : (
          <div key="main-content" className="relative">
            <Navbar 
              darkMode={darkMode} 
              setDarkMode={setDarkMode} 
              musicPlaying={musicPlaying} 
              setMusicPlaying={setMusicPlaying} 
            />
            
            <main className="overflow-hidden">
              <Hero darkMode={darkMode} />
              <PremiumGallery darkMode={darkMode} />
              <Admire darkMode={darkMode} />
              <StarOfTheDay darkMode={darkMode} />
              <OpenLetter darkMode={darkMode} />
              <MuseumOfHer />
              <Celebration darkMode={darkMode} />
              <WhyTodayIsSpecial darkMode={darkMode} />
              <FinalEnding darkMode={darkMode} />
            </main>
            
            <Footer darkMode={darkMode} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;