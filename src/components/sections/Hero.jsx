import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const TypewriterText = ({ text, onComplete, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let timeoutId;
    
    // Initial delay before typing starts
    const startTimeout = setTimeout(() => {
      let i = 0;
      const typeNextChar = () => {
        if (i <= text.length) {
          setDisplayText(text.slice(0, i));
          i++;
          timeoutId = setTimeout(typeNextChar, 60 + Math.random() * 30);
        } else if (onComplete) {
          timeoutId = setTimeout(onComplete, 500); // Wait a bit after finishing
        }
      };
      typeNextChar();
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeoutId);
    };
  }, [text, delay, onComplete]);

  return (
    <span className="border-r-[1px] border-rose-400/50 pr-1 animate-pulse whitespace-pre-line text-center text-rose-800 text-xl md:text-2xl font-light leading-relaxed">
      {displayText}
    </span>
  );
};

export default function Hero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [sequenceStep, setSequenceStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let timers = [];
    // 0: "Today is not just another day..."
    timers.push(setTimeout(() => setSequenceStep(1), 3500));
    // 1: "Today is about someone truly special."
    timers.push(setTimeout(() => setSequenceStep(2), 7000));
    // 2: "Happy Birthday, Muskan ✨" + Photo Reveal
    timers.push(setTimeout(() => setSequenceStep(3), 11000));
    // 3: Start Typing "A beautiful soul..."
    timers.push(setTimeout(() => setSequenceStep(4), 14000));

    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[120vh] flex flex-col items-center justify-center overflow-hidden bg-transparent perspective-1000"
    >
      {/* ── Animated Night Sky ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute w-[800px] h-[800px] bg-rose-200 blur-[150px] rounded-full top-0 left-1/2 -translate-x-1/2 opacity-50" />
        <div className="absolute w-[600px] h-[600px] bg-pink-300/30 blur-[120px] rounded-full top-[10%] left-[-10%] animate-aurora-1" />
        <div className="absolute w-[700px] h-[700px] bg-rose-300/20 blur-[120px] rounded-full bottom-[10%] right-[-10%] animate-aurora-2" />
        
        {/* Slow Floating Stars */}
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, Math.random() * 0.5 + 0.2, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 20,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl px-4 pt-10 pb-40">
        
        {/* ── Sequential Text Reveal ── */}
        <div className="h-32 flex items-center justify-center mb-16 text-center">
          <AnimatePresence mode="wait">
            {sequenceStep === 0 && (
              <motion.p
                key="msg-0"
                initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="text-2xl md:text-4xl font-light text-rose-800 tracking-wide"
              >
                {birthdayData.heroSequence[0]}
              </motion.p>
            )}
            {sequenceStep === 1 && (
              <motion.p
                key="msg-1"
                initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="text-2xl md:text-4xl font-light text-rose-800 tracking-wide"
              >
                {birthdayData.heroSequence[1]}
              </motion.p>
            )}
            {sequenceStep >= 2 && (
              <motion.h1
                key="msg-2"
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 2, ease: 'easeOut' }}
                className="text-5xl md:text-7xl lg:text-8xl font-light text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-500 to-rose-700 drop-shadow-lg"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {birthdayData.heroSequence[2]}
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* ── Photo Reveal ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={sequenceStep >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
          className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mb-16"
        >
          {/* Glowing Aura */}
          <motion.div 
            className="absolute -inset-4 rounded-full bg-rose-400/30 blur-3xl z-0"
            animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Photo */}
          <motion.div 
            className="absolute inset-0 z-10 rounded-full overflow-hidden border-[1px] border-rose-300/50 shadow-[0_0_40px_rgba(244,63,94,0.2)]"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img 
              src={birthdayData.starOfTheDay.photo} 
              alt="Muskan" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
          </motion.div>
        </motion.div>

        {/* ── Typewriter Reveal ── */}
        <div className="h-32 flex items-center justify-center">
          {sequenceStep >= 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <TypewriterText text={birthdayData.heroEnding} delay={500} />
            </motion.div>
          )}
        </div>

      </div>
      
      {/* Soft gradient fade into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#ffe4e6] to-transparent z-20 pointer-events-none" />
    </section>
  );
}