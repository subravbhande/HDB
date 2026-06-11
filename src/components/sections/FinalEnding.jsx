import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

export default function FinalEnding() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [step, setStep] = useState(0);

  const messages = birthdayData.endingMessages; // 5 messages
  
  // Custom timing logic based on user request:
  // "Thank you for every memory."
  // "Thank you for every laugh."
  // "Thank you for being yourself."
  // Pause.
  // "Happy Birthday ❤️"
  // Pause.
  // "Best Friend Forever ✨"
  // End with: A glowing handwritten signature.

  useEffect(() => {
    if (!isInView) return;
    
    let timer;
    if (step < 3) {
      // First 3 sentences
      timer = setTimeout(() => setStep(prev => prev + 1), 3500);
    } else if (step === 3) {
      // Pause before Happy Birthday
      timer = setTimeout(() => setStep(prev => prev + 1), 4500); 
    } else if (step === 4) {
      // Pause before Best Friend Forever
      timer = setTimeout(() => setStep(prev => prev + 1), 4500);
    } else if (step === 5) {
      // Final reveal of signature
      timer = setTimeout(() => setStep(prev => prev + 1), 5000);
    }
    
    return () => clearTimeout(timer);
  }, [isInView, step]);

  return (
    <section id="ending" className="relative min-h-[120vh] bg-transparent flex items-center justify-center overflow-hidden" ref={containerRef}>
      
      {/* ── Night Sky & Thousands of Stars ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft aurora base */}
        <div className="absolute inset-0 bg-gradient-to-t from-rose-100 to-rose-50 opacity-50" />
        
        {/* Tiny stars */}
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 0.5,
              height: Math.random() * 2 + 0.5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      {/* ── Background Floating Photos ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {birthdayData.endingSlideshow.map((photo, i) => (
          <motion.div
            key={i}
            className="absolute rounded-lg overflow-hidden shadow-2xl opacity-10 filter grayscale brightness-50"
            style={{
              width: Math.random() * 150 + 100,
              height: Math.random() * 200 + 150,
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
            }}
            initial={{ opacity: 0 }}
            animate={step > 0 ? {
              opacity: [0, 0.15, 0],
              y: [50, -100],
              rotate: [Math.random() * -15, Math.random() * 15]
            } : { opacity: 0 }}
            transition={{
              duration: Math.random() * 15 + 20,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: 'linear'
            }}
          >
            <img src={photo} alt="Memory" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>

      {/* ── Central Text Content ── */}
      <div className="relative z-10 w-full max-w-4xl px-6 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <AnimatePresence mode="wait">
          
          {/* Sequential Messages 0-4 */}
          {step < 5 && (
            <motion.div
              key={`msg-${step}`}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <h2 
                className={`text-3xl md:text-5xl lg:text-6xl font-light leading-relaxed tracking-wide text-transparent bg-clip-text ${
                  step === 3 ? 'bg-gradient-to-r from-rose-500 to-pink-500' : 
                  step === 4 ? 'bg-gradient-to-r from-rose-600 via-pink-600 to-rose-800' :
                  'bg-gradient-to-r from-rose-700 to-rose-900'
                } drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]`}
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {messages[step]}
              </h2>
            </motion.div>
          )}

          {/* Final Reveal (Signature) */}
          {step >= 5 && (
            <motion.div
              key="final-signature"
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(15px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 3, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center mt-20"
            >
              <div className="relative">
                <div className="absolute -inset-20 bg-rose-300/30 blur-[80px] rounded-full z-0" />
                <h1 
                  className="relative z-10 text-5xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 drop-shadow-md"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Yours truly,
                </h1>
                <p 
                  className="relative z-10 text-3xl md:text-5xl text-[#FFD166] mt-6 text-right"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  {birthdayData.letter.signature}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}