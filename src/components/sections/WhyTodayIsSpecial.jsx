import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

export default function WhyTodayIsSpecial() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lines = birthdayData.whyTodayIsSpecial;

  return (
    <section id="special" className="relative min-h-screen py-32 flex items-center justify-center overflow-hidden" ref={containerRef}>
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-rose-400/20"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 10px rgba(255,255,255,0.5)'
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 md:px-8">
        <div className="glass-card bg-white/50 border border-rose-100 rounded-[2rem] md:rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-xl">
          {/* Subtle moving gradient inside card */}
          <motion.div 
            className="absolute -inset-[100%] opacity-20 pointer-events-none"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, #f9a8d4 0deg, #c084fc 90deg, #60a5fa 180deg, #f9a8d4 360deg)',
              filter: 'blur(40px)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative z-10 space-y-12 md:space-y-16">
            {lines.map((line, idx) => {
              // Calculate specific opacity range for each line based on scroll progress
              const start = idx * (1 / (lines.length + 1));
              const peak = start + (1 / (lines.length * 2));
              const end = start + (1 / lines.length);

              const opacity = useTransform(
                scrollYProgress,
                [start - 0.1, peak, end + 0.1],
                [0, 1, 0.2] // Fades out slightly as next lines appear
              );

              const y = useTransform(
                scrollYProgress,
                [start - 0.1, peak],
                [30, 0]
              );

              return (
                <motion.p
                  key={idx}
                  style={{ opacity, y }}
                  className="text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed text-rose-900"
                >
                  {line}
                </motion.p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}