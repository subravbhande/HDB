import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';
import { FiX } from 'react-icons/fi';

export default function OpenLetter({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });

  const letter = birthdayData.letter;

  // Prevent scrolling when letter is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <section id="letter" className="relative min-h-screen py-24 flex items-center justify-center overflow-hidden" ref={containerRef}>
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/5 to-transparent dark:via-amber-500/5" />
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-400/20"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 10px rgba(251, 191, 36, 0.3)'
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className={`text-center mb-12 transition-opacity duration-500 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-rose-500 dark:from-amber-400 dark:to-rose-400">
            A Letter For You
          </h2>
          <p className="text-amber-800/70 dark:text-amber-200/70 text-lg font-medium tracking-widest uppercase">Tap to open</p>
        </motion.div>

        <div className="relative w-full max-w-md aspect-[4/3] flex items-center justify-center" style={{ perspective: '1200px' }}>
          {/* ENVELOPE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isOpen ? { opacity: 0, scale: 0.9, y: 50 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{ 
              y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 }
            }}
            onClick={() => setIsOpen(true)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative w-full h-full cursor-pointer group"
          >
            {/* Envelope Back (Inside) */}
            <div className="absolute inset-0 rounded-lg shadow-xl bg-amber-200 dark:bg-amber-800 overflow-hidden" />
            
            {/* Paper poking out slightly */}
            <motion.div 
              className="absolute left-4 right-4 bg-[#fff5f5] rounded-t-md shadow-inner"
              initial={{ top: '10%' }}
              animate={{ top: isHovered ? '-10%' : '10%' }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ bottom: '10%', backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}
            >
              <div className="w-full h-full flex flex-col p-6 opacity-40">
                <div className="w-1/2 h-3 bg-amber-900/20 rounded mb-6"></div>
                <div className="w-full h-2 bg-amber-900/20 rounded mb-3"></div>
                <div className="w-full h-2 bg-amber-900/20 rounded mb-3"></div>
                <div className="w-3/4 h-2 bg-amber-900/20 rounded mb-3"></div>
              </div>
            </motion.div>

            {/* Bottom Triangle */}
            <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-amber-100 dark:bg-amber-900 drop-shadow-md z-20" 
                 style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }} />
                 
            {/* Left Triangle */}
            <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-amber-50 dark:bg-amber-950 z-20 shadow-[2px_0_10px_rgba(0,0,0,0.05)]" 
                 style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
                 
            {/* Right Triangle */}
            <div className="absolute top-0 bottom-0 right-0 w-1/2 bg-amber-50 dark:bg-amber-950 z-20 shadow-[-2px_0_10px_rgba(0,0,0,0.05)]" 
                 style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }} />
            
            {/* Top Flap (Animated) */}
            <motion.div 
              className="absolute top-0 left-0 right-0 h-[60%] z-30 drop-shadow-lg origin-top"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isHovered ? 150 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 bg-amber-200 dark:bg-amber-800" 
                   style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', backfaceVisibility: 'hidden' }} />
              
              {/* Inside of flap */}
              <div className="absolute inset-0 bg-amber-300 dark:bg-amber-700" 
                   style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transform: 'rotateX(180deg)', backfaceVisibility: 'hidden' }} />

              {/* Wax Seal */}
              <motion.div 
                className="absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-red-700 dark:bg-red-800 shadow-xl flex items-center justify-center border-[3px] border-red-900/30"
                style={{ top: 'calc(100% - 32px)', backfaceVisibility: 'hidden' }}
              >
                <span className="text-red-200 font-serif italic text-3xl font-bold drop-shadow-md">K</span>
              </motion.div>
            </motion.div>
            
            {/* Glow behind envelope */}
            <div className="absolute -inset-10 bg-amber-400/30 blur-3xl -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* FULL SCREEN LETTER MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12"
          >
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Letter Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
              className="relative w-full max-w-3xl max-h-full bg-[#fffcf8] dark:bg-[#fdf6e3] shadow-2xl rounded-sm overflow-hidden flex flex-col"
              style={{ 
                backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(139, 69, 19, 0.1)'
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#fffcf8] dark:from-[#fdf6e3] to-transparent z-10 pointer-events-none" />
              
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 text-amber-900/50 hover:text-amber-900 dark:hover:text-amber-800 transition-colors bg-[#fffcf8]/50 rounded-full backdrop-blur-sm"
              >
                <FiX size={28} />
              </button>

              <div className="overflow-y-auto p-6 sm:p-10 md:p-14 lg:p-16 relative z-0 custom-scrollbar">
                <div 
                  className="space-y-6 text-amber-950/90 dark:text-amber-900 leading-relaxed tracking-wide text-lg sm:text-xl md:text-2xl"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-amber-800 border-b border-amber-900/10 pb-4 inline-block"
                  >
                    {letter.salutation}
                  </motion.p>
                  
                  {letter.paragraphs.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + (Math.min(idx, 10) * 0.1), duration: 0.8 }}
                      className="whitespace-pre-line"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="pt-12 mt-8 text-right font-bold text-amber-800 text-2xl sm:text-3xl border-t border-amber-900/10"
                  >
                    {letter.signature}
                  </motion.div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fffcf8] dark:from-[#fdf6e3] to-transparent z-10 pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(120, 53, 15, 0.2);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(120, 53, 15, 0.4);
        }
      `}</style>
    </section>
  );
}