import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Generate stars once
function generateStars(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
    opacity: Math.random() * 0.7 + 0.3
  }));
}

export default function WelcomeIntro({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0=stars, 1=text, 2=button
  const stars = useMemo(() => generateStars(120), []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1200);
    const t2 = setTimeout(() => setPhase(2), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 30%, #fecdd3 60%, #fda4af 100%)' }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        {/* Stars */}
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: 'easeInOut'
            }}
          />
        ))}

        {/* Floating particles */}
        {Array.from({ length: 20 }, (_, i) => (
          <motion.div
            key={`p-${i}`}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: `radial-gradient(circle, ${['#fda4af', '#f43f5e', '#fb7185', '#e11d48'][i % 4]}88, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut'
            }}
          />
        ))}

        {/* Aurora glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[600px] h-[600px] -top-40 -left-40 rounded-full bg-rose-400/20 blur-[120px] animate-aurora-1" />
          <div className="absolute w-[500px] h-[500px] -bottom-40 -right-40 rounded-full bg-pink-400/20 blur-[120px] animate-aurora-2" />
          <div className="absolute w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-300/20 blur-[100px] animate-aurora-3" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          {/* Sparkle line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={phase >= 1 ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-40 h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-pink-400/60 to-transparent"
          />

          {/* Title lines */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-rose-700 text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-light"
          >
            a special surprise awaits
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={phase >= 1 ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            style={{
              background: 'linear-gradient(135deg, #be123c, #f43f5e, #fb7185, #be123c)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 4s ease infinite',
            }}
          >
            Happy Birthday
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 1 ? { opacity: 0.7, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-rose-900/80 text-lg md:text-xl font-light max-w-md mx-auto mb-12"
            style={{ fontFamily: "'Caveat', cursive", fontSize: '1.5rem' }}
          >
            This is made with love, just for you ✨
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(236, 72, 153, 0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={onComplete}
            className="relative px-10 py-4 rounded-full text-rose-900 font-medium text-lg overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, rgba(253,164,175,0.4), rgba(251,113,133,0.4))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(244,63,94,0.2)',
            }}
          >
            <span className="relative z-10">Begin the Surprise ✨</span>
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(135deg, rgba(253,164,175,0.6), rgba(251,113,133,0.6))',
              }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-rose-100 to-transparent pointer-events-none" />
      </motion.div>
    </AnimatePresence>
  );
}