import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

export default function StarOfTheDay() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const data = birthdayData.starOfTheDay;

  return (
    <section id="star" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent" ref={containerRef}>
      
      {/* ── Cinematic Moving Spotlight ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[150vw] h-[150vh] origin-top"
          style={{
            background: 'radial-gradient(ellipse at top, rgba(249, 168, 212, 0.15) 0%, transparent 60%)',
          }}
          animate={{ rotate: [-5, 5, -5], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Floating Glow Particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-rose-400"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 10px rgba(244,63,94,0.4)'
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, Math.random() * 0.8 + 0.2, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center justify-center py-32">
        
        {/* Minimal Movie Poster Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="mb-12 text-center"
        >
          <p className="text-rose-500 text-[10px] md:text-xs tracking-[0.5em] uppercase mb-4">Focus</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-rose-900 tracking-widest font-light drop-shadow-sm">
            {data.tagline}
          </h2>
        </motion.div>

        {/* Elegant Photo Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-[400px] md:max-w-[500px]"
        >
          {/* Subtle frame */}
          <div className="relative aspect-[3/4] overflow-hidden shadow-2xl border border-rose-200/50">
            <motion.img
              src={data.photo}
              alt="Star of the day"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            {/* Cinematic bottom fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-100 via-transparent to-transparent opacity-80" />
          </div>
          
          {/* Decorative minimalist line */}
          <motion.div 
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-rose-400/60 to-transparent"
            initial={{ height: 0 }}
            animate={isInView ? { height: 120 } : {}}
            transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}