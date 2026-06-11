import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

// ── Floating Sparkle Particle ──────────────────────────────────────────────────
const SparkleParticle = ({ size, left, top, delay, duration, darkMode }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      left,
      top,
      background: darkMode
        ? 'radial-gradient(circle, rgba(236,72,153,0.6) 0%, rgba(168,85,247,0.3) 50%, transparent 70%)'
        : 'radial-gradient(circle, rgba(245,158,11,0.5) 0%, rgba(236,72,153,0.3) 50%, transparent 70%)',
    }}
    animate={{
      y: [0, -30, 10, -20, 0],
      x: [0, 15, -10, 5, 0],
      scale: [1, 1.4, 0.8, 1.2, 1],
      opacity: [0.3, 0.8, 0.4, 0.7, 0.3],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

// ── Sparkle Particles Config ───────────────────────────────────────────────────
const sparkles = [
  { size: 6, left: '8%', top: '12%', delay: 0, duration: 6 },
  { size: 4, left: '85%', top: '8%', delay: 1.2, duration: 7 },
  { size: 5, left: '20%', top: '75%', delay: 0.5, duration: 5.5 },
  { size: 7, left: '70%', top: '60%', delay: 2, duration: 8 },
  { size: 3, left: '45%', top: '20%', delay: 0.8, duration: 6.5 },
  { size: 5, left: '92%', top: '45%', delay: 1.5, duration: 7.5 },
  { size: 4, left: '15%', top: '50%', delay: 2.5, duration: 5 },
  { size: 6, left: '60%', top: '85%', delay: 0.3, duration: 6.8 },
];

// ── Gradient Map (Tailwind class → actual CSS gradient) ────────────────────────
const gradientMap = {
  'from-amber-400 to-orange-500': 'linear-gradient(135deg, #fbbf24, #f97316)',
  'from-pink-400 to-rose-500': 'linear-gradient(135deg, #f472b6, #f43f5e)',
  'from-purple-400 to-indigo-500': 'linear-gradient(135deg, #c084fc, #6366f1)',
  'from-sky-400 to-cyan-500': 'linear-gradient(135deg, #38bdf8, #06b6d4)',
  'from-emerald-400 to-green-500': 'linear-gradient(135deg, #34d399, #22c55e)',
  'from-yellow-400 to-amber-500': 'linear-gradient(135deg, #facc15, #f59e0b)',
  'from-fuchsia-400 to-pink-500': 'linear-gradient(135deg, #e879f9, #ec4899)',
};

const glowColorMap = {
  'from-amber-400 to-orange-500': 'rgba(251,191,36,0.3)',
  'from-pink-400 to-rose-500': 'rgba(244,63,94,0.3)',
  'from-purple-400 to-indigo-500': 'rgba(99,102,241,0.3)',
  'from-sky-400 to-cyan-500': 'rgba(6,182,212,0.3)',
  'from-emerald-400 to-green-500': 'rgba(34,197,94,0.3)',
  'from-yellow-400 to-amber-500': 'rgba(245,158,11,0.3)',
  'from-fuchsia-400 to-pink-500': 'rgba(232,121,249,0.3)',
};

// ── Admire Card ────────────────────────────────────────────────────────────────
const AdmireCard = ({ item, index, darkMode }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-60px' });

  const cssGradient = gradientMap[item.gradient] || 'linear-gradient(135deg, #a855f7, #ec4899)';
  const glowColor = glowColorMap[item.gradient] || 'rgba(168,85,247,0.3)';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      className="group relative"
    >
      {/* Glow border on hover */}
      <div
        className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
        style={{ background: cssGradient }}
      />

      {/* Card */}
      <div
        className={`
          relative glass-card rounded-2xl p-6 sm:p-8 h-full
          transition-shadow duration-500
          text-rose-900
        `}
        style={{
          boxShadow: `0 4px 20px -6px ${glowColor}`,
        }}
      >
        {/* Subtle gradient overlay at top */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
          style={{ background: cssGradient }}
        />

        {/* Emoji */}
        <motion.div
          className="text-5xl sm:text-6xl mb-4"
          whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          {item.emoji}
        </motion.div>

        {/* Title with gradient */}
        <h3
          className="text-xl sm:text-2xl font-bold mb-3"
          style={{
            background: cssGradient,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          {item.title}
        </h3>

        {/* Message */}
        <p
          className={`
            text-sm sm:text-base leading-relaxed font-light
            text-rose-800
          `}
        >
          {item.message}
        </p>

        {/* Decorative corner glow */}
        <div
          className="absolute bottom-0 right-0 w-24 h-24 rounded-br-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at bottom right, ${glowColor}, transparent 70%)`,
          }}
        />
      </div>
    </motion.div>
  );
};

// ── Main Admire Section ────────────────────────────────────────────────────────
const Admire = ({ darkMode }) => {
  const sectionRef = useRef(null);
  const headingInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const items = birthdayData.bestVersion;

  return (
    <section
      id="admire"
      ref={sectionRef}
      className={`
        relative py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden
        bg-transparent
      `}
    >
      {/* ── Background ambient blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[500px] h-[500px] rounded-full animate-aurora-1 opacity-20"
          style={{
            top: '-10%',
            left: '-5%',
            background: darkMode
              ? 'radial-gradient(circle, rgba(168,85,247,0.4), transparent 70%)'
              : 'radial-gradient(circle, rgba(236,72,153,0.2), transparent 70%)',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full animate-aurora-2 opacity-15"
          style={{
            bottom: '-5%',
            right: '-5%',
            background: darkMode
              ? 'radial-gradient(circle, rgba(236,72,153,0.35), transparent 70%)'
              : 'radial-gradient(circle, rgba(168,85,247,0.15), transparent 70%)',
          }}
        />
      </div>

      {/* ── Floating sparkle particles ── */}
      {sparkles.map((s, i) => (
        <SparkleParticle key={i} {...s} darkMode={darkMode} />
      ))}

      {/* ── Content Container ── */}
      <div className="relative max-w-7xl mx-auto">
        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-20"
        >
          <motion.span
            className={`
              inline-block text-sm sm:text-base font-medium tracking-widest uppercase mb-4
              text-rose-600
            `}
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            ✦ A Tribute to You ✦
          </motion.span>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
            style={{
              background: 'linear-gradient(135deg, #be123c, #f43f5e, #fb7185)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
            }}
          >
            Things I Admire About You
          </h2>

          <motion.p
            className={`
              mt-4 max-w-2xl mx-auto text-base sm:text-lg
              text-rose-700
            `}
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Every single thing that makes you the incredible person you are.
          </motion.p>
        </motion.div>

        {/* ── Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, index) => (
            <AdmireCard
              key={item.id}
              item={item}
              index={index}
              darkMode={darkMode}
            />
          ))}
        </div>

        {/* ── Bottom decorative divider ── */}
        <motion.div
          className="flex items-center justify-center mt-16 sm:mt-20 gap-3"
          initial={{ opacity: 0 }}
          animate={headingInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div
            className={`h-px w-16 sm:w-24 bg-rose-300`}
          />
          <span className="text-xl sm:text-2xl opacity-60">💎</span>
          <div
            className={`h-px w-16 sm:w-24 bg-rose-300`}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Admire;