import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const LetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="py-24 relative overflow-hidden flex flex-col justify-center items-center">
      
      {/* Decorative ambient glowing lights */}
      <div className="absolute top-[10%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-pink-400/10 dark:bg-purple-950/15 blur-3xl -z-10" />
      <div className="absolute bottom-[10%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-purple-400/10 dark:bg-pink-950/15 blur-3xl -z-10" />

      <div className="max-w-4xl w-full mx-auto px-4 z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm bg-pink-100/50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full">
              From the Heart
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            A Handwritten <span className="text-gradient">Letter</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >
            Sometimes it's hard to say how much someone means to you in words. Click the envelope below to open a private message written just for you.
          </motion.p>
        </div>

        {/* Envelope Container */}
        <div className="relative w-full flex flex-col items-center justify-center min-h-[500px]">
          
          <AnimatePresence mode="wait">
            {!isOpen ? (
              
              /* Envelope Sealed State */
              <motion.div
                key="envelope-closed"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                onClick={() => setIsOpen(true)}
                className="w-80 h-52 sm:w-96 sm:h-60 bg-gradient-to-br from-pink-100 to-rose-200 dark:from-purple-950/60 dark:to-indigo-950/60 border border-white/40 dark:border-white/10 rounded-2xl shadow-2xl relative cursor-pointer group flex flex-col justify-center items-center p-6 overflow-hidden"
              >
                
                {/* Envelope Flap crease simulation */}
                <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent clip-path-flap pointer-events-none" />
                
                {/* Glow outline */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-10 group-hover:opacity-30 blur-md transition-opacity duration-300" />
                
                <div className="z-10 flex flex-col items-center gap-4 text-center">
                  
                  {/* Pulsing seal */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-16 h-16 rounded-full bg-pink-500 hover:bg-pink-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/30"
                  >
                    <Heart className="w-8 h-8 fill-current text-white animate-pulse" />
                  </motion.div>

                  <h3 className="font-sans font-bold text-slate-800 dark:text-slate-200 text-lg">
                    Tap to open letter for {birthdayData.friendName}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                    Sealed with absolute appreciation ✨
                  </p>
                </div>

                {/* Stars/confetti details inside card */}
                <div className="absolute top-4 left-4"><Sparkles className="w-4 h-4 text-pink-400/40" /></div>
                <div className="absolute bottom-4 right-4"><Sparkles className="w-4 h-4 text-purple-400/40" /></div>

              </motion.div>

            ) : (

              /* Unfolded Letter State */
              <motion.div
                key="letter-open"
                initial={{ opacity: 0, scale: 0.95, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 50 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full max-w-2xl bg-gradient-to-b from-[#fbfaf5] to-[#f7f5e9] dark:from-[#1b1731] dark:to-[#141029] text-slate-800 dark:text-slate-100 rounded-3xl p-6 sm:p-12 shadow-2xl relative border border-[#e5dec0]/40 dark:border-white/5 overflow-hidden"
              >
                
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-6 right-6 p-2.5 bg-slate-200/50 dark:bg-white/5 hover:bg-pink-500 hover:text-white dark:hover:bg-pink-500 rounded-full transition-colors z-20 text-slate-500 dark:text-slate-400"
                  title="Close Letter"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Deco elements */}
                <div className="absolute top-8 left-8 text-pink-400/20"><Heart className="w-10 h-10 fill-current" /></div>
                <div className="absolute bottom-8 right-8 text-purple-400/20"><Sparkles className="w-10 h-10" /></div>

                {/* Letter Content */}
                <div className="font-handwritten text-xl sm:text-2xl md:text-3xl leading-loose select-text relative z-10 pr-4 sm:pr-8">
                  
                  {/* Salutation */}
                  <motion.h3 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-extrabold text-pink-600 dark:text-pink-400 mb-6"
                  >
                    {birthdayData.letter.salutation}
                  </motion.h3>

                  {/* Paragraphs */}
                  <div className="space-y-6 text-slate-700 dark:text-slate-200">
                    {birthdayData.letter.paragraphs.map((p, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + idx * 0.2, duration: 0.8 }}
                      >
                        {p}
                      </motion.p>
                    ))}
                  </div>

                  {/* Valediction */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="mt-12 text-right text-purple-600 dark:text-purple-400"
                  >
                    <p className="text-base sm:text-lg italic font-sans font-bold opacity-80 mb-2">
                      {birthdayData.letter.valediction}
                    </p>
                    <p className="font-black text-2xl sm:text-3xl">
                      {birthdayData.letter.signature}
                    </p>
                  </motion.div>

                </div>

                {/* Subtle paper lines overlay */}
                <div className="absolute inset-0 bg-paper-lines pointer-events-none opacity-[0.05] dark:opacity-[0.02]" />

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default LetterSection;