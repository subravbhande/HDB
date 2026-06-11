import { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRef } from 'react';

/* ───────────────────────────────────────────────────────
   Celebration.jsx  –  Grand Birthday Cake & Party Section
   ─────────────────────────────────────────────────────── */

// ── Sparkle Particle ──
const SparkleParticle = ({ delay, x, y, size = 6 }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      top: `${y}%`,
      background: 'radial-gradient(circle, #fbbf24, #f472b6)',
      boxShadow: '0 0 8px 2px rgba(251,191,36,0.5)',
    }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 1, 1, 0],
      scale: [0, 1.2, 1, 0],
      y: [0, -30, -60, -100],
    }}
    transition={{
      duration: 2.5,
      delay,
      repeat: Infinity,
      repeatDelay: Math.random() * 2,
      ease: 'easeOut',
    }}
  />
);

// ── Floating Balloon ──
const Balloon = ({ color, startX, delay, size = 48 }) => (
  <motion.div
    className="absolute bottom-0 pointer-events-none"
    style={{ left: `${startX}%` }}
    initial={{ y: 200, opacity: 0, scale: 0.3 }}
    animate={{
      y: [200, -800],
      opacity: [0, 1, 1, 0.6],
      scale: [0.3, 1, 1.1, 0.9],
      x: [0, Math.random() * 60 - 30, Math.random() * 40 - 20],
    }}
    transition={{
      duration: 6 + Math.random() * 4,
      delay,
      ease: 'easeOut',
    }}
  >
    {/* Balloon Body */}
    <div
      className="rounded-full relative"
      style={{
        width: size,
        height: size * 1.2,
        background: `radial-gradient(circle at 35% 30%, ${color}dd, ${color}88)`,
        boxShadow: `0 4px 20px ${color}40, inset 0 -4px 12px ${color}30`,
      }}
    >
      {/* Shine */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 0.25,
          height: size * 0.35,
          top: '15%',
          left: '25%',
          background: 'rgba(255,255,255,0.45)',
          filter: 'blur(2px)',
        }}
      />
    </div>
    {/* String */}
    <div
      className="mx-auto"
      style={{
        width: 1.5,
        height: 40,
        background: 'rgba(255,255,255,0.25)',
      }}
    />
  </motion.div>
);

// ── Candle Flame ──
const CandleFlame = ({ isLit }) => (
  <AnimatePresence>
    {isLit && (
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0, y: -20 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute -top-3 rounded-full"
          style={{
            width: 28,
            height: 28,
            background: 'radial-gradient(circle, rgba(251,191,36,0.5), transparent)',
            filter: 'blur(6px)',
          }}
          animate={{
            scale: [1, 1.3, 1, 1.2, 1],
            opacity: [0.6, 0.8, 0.5, 0.9, 0.6],
          }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Flame */}
        <motion.div
          style={{
            width: 12,
            height: 20,
            background: 'linear-gradient(to top, #f97316, #fbbf24, #fef3c7)',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            boxShadow: '0 0 12px 4px rgba(251,191,36,0.6)',
          }}
          animate={{
            scaleX: [1, 0.85, 1.1, 0.9, 1],
            scaleY: [1, 1.15, 0.9, 1.1, 1],
            rotate: [0, -3, 3, -2, 0],
          }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Inner blue core */}
        <div
          className="absolute bottom-0"
          style={{
            width: 5,
            height: 6,
            background: 'linear-gradient(to top, #3b82f6, #60a5fa)',
            borderRadius: '50%',
          }}
        />
      </motion.div>
    )}
  </AnimatePresence>
);

// ── Birthday Cake ──
const BirthdayCake = ({ onBlow, candlesLit }) => {
  const cakeColors = {
    top: 'linear-gradient(135deg, #f472b6, #ec4899, #db2777)',
    middle: 'linear-gradient(135deg, #a855f7, #9333ea, #7c3aed)',
    bottom: 'linear-gradient(135deg, #f59e0b, #d97706, #b45309)',
    frosting: 'linear-gradient(90deg, #fce7f3, #fbcfe8, #fce7f3)',
    frostingMid: 'linear-gradient(90deg, #e9d5ff, #d8b4fe, #e9d5ff)',
    frostingBot: 'linear-gradient(90deg, #fef3c7, #fde68a, #fef3c7)',
  };

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      onClick={onBlow}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Plate / Stand */}
      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full"
        style={{
          width: 260,
          height: 16,
          background: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        }}
      />

      {/* Bottom Layer */}
      <div className="relative flex flex-col items-center">
        {/* Bottom Tier */}
        <div className="relative">
          <div
            className="rounded-xl"
            style={{
              width: 220,
              height: 60,
              background: cakeColors.bottom,
              boxShadow: '0 8px 24px rgba(180,83,9,0.3)',
            }}
          />
          {/* Frosting drip */}
          <div
            className="absolute -top-3 left-0 right-0 rounded-t-lg"
            style={{
              height: 14,
              background: cakeColors.frostingBot,
              borderRadius: '8px 8px 0 0',
            }}
          />
          {/* Drip details */}
          {[20, 60, 100, 150, 190].map((l, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: l,
                top: -3,
                width: 8 + (i % 2) * 4,
                height: 12 + (i % 3) * 6,
                background: cakeColors.frostingBot,
                borderRadius: '0 0 50% 50%',
              }}
            />
          ))}
        </div>

        {/* Middle Tier */}
        <div className="relative -mt-2">
          <div
            className="rounded-xl mx-auto"
            style={{
              width: 170,
              height: 55,
              background: cakeColors.middle,
              boxShadow: '0 6px 20px rgba(147,51,234,0.3)',
            }}
          />
          <div
            className="absolute -top-3 left-0 right-0"
            style={{
              height: 12,
              background: cakeColors.frostingMid,
              borderRadius: '6px 6px 0 0',
              width: 170,
              margin: '0 auto',
            }}
          />
          {[15, 50, 90, 130].map((l, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: (220 - 170) / 2 + l,
                top: -3,
                width: 7 + (i % 2) * 3,
                height: 10 + (i % 3) * 5,
                background: cakeColors.frostingMid,
                borderRadius: '0 0 50% 50%',
              }}
            />
          ))}
        </div>

        {/* Top Tier */}
        <div className="relative -mt-2">
          <div
            className="rounded-xl mx-auto"
            style={{
              width: 120,
              height: 50,
              background: cakeColors.top,
              boxShadow: '0 4px 16px rgba(236,72,153,0.35)',
            }}
          />
          <div
            className="absolute -top-3 mx-auto left-0 right-0"
            style={{
              height: 12,
              background: cakeColors.frosting,
              borderRadius: '6px 6px 0 0',
              width: 120,
            }}
          />
          {[10, 45, 80].map((l, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: (220 - 120) / 2 + l,
                top: -3,
                width: 6 + (i % 2) * 3,
                height: 8 + (i % 3) * 5,
                background: cakeColors.frosting,
                borderRadius: '0 0 50% 50%',
              }}
            />
          ))}

          {/* Candles */}
          <div className="absolute -top-16 left-0 right-0 flex justify-center gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <CandleFlame isLit={candlesLit} />
                {/* Candle stick */}
                <div
                  className="rounded-sm mt-1"
                  style={{
                    width: 8,
                    height: 28,
                    background: `linear-gradient(135deg, ${
                      ['#f472b6', '#a78bfa', '#fbbf24'][i]
                    }, ${['#ec4899', '#8b5cf6', '#f59e0b'][i]})`,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  }}
                >
                  {/* Wick */}
                  <div
                    className="mx-auto -mt-1"
                    style={{
                      width: 2,
                      height: 5,
                      background: '#374151',
                      borderRadius: 1,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative dots on cake */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-3">
          {['#fbbf24', '#f472b6', '#a78bfa', '#34d399', '#f472b6', '#fbbf24'].map(
            (c, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: 6,
                  height: 6,
                  background: c,
                  boxShadow: `0 0 6px ${c}80`,
                }}
              />
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════
//  MAIN Celebration Component
// ═══════════════════════════════════════════════════════
const Celebration = ({ darkMode }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [celebrating, setCelebrating] = useState(false);
  const [showText, setShowText] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Pre-compute random positions for sparkle particles
  const sparkles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 90 + 5,
        y: Math.random() * 70 + 10,
        delay: Math.random() * 3,
        size: Math.random() * 5 + 4,
      })),
    []
  );

  // Pre-compute balloon data
  const balloons = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        color: [
          '#f472b6',
          '#a78bfa',
          '#fbbf24',
          '#34d399',
          '#60a5fa',
          '#f97316',
          '#e879f9',
          '#fb923c',
          '#38bdf8',
          '#a3e635',
          '#f43f5e',
          '#818cf8',
          '#facc15',
          '#2dd4bf',
        ][i],
        startX: Math.random() * 85 + 5,
        delay: Math.random() * 2,
        size: 36 + Math.random() * 24,
      })),
    []
  );

  // ── Fire confetti bursts ──
  const fireConfetti = useCallback(() => {
    const duration = 4000;
    const end = Date.now() + duration;

    // Initial big burst
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { x: 0.5, y: 0.45 },
      colors: ['#ec4899', '#a855f7', '#fbbf24', '#3b82f6', '#34d399', '#f97316'],
      startVelocity: 45,
      gravity: 0.8,
      ticks: 300,
    });

    // Fireworks from different origins
    const colors = [
      ['#ec4899', '#f9a8d4'],
      ['#a855f7', '#c4b5fd'],
      ['#fbbf24', '#fde68a'],
      ['#3b82f6', '#93c5fd'],
      ['#34d399', '#6ee7b7'],
      ['#f97316', '#fdba74'],
    ];

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      const colorSet = colors[Math.floor(Math.random() * colors.length)];

      // Left burst
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 60,
        origin: { x: 0.05 + Math.random() * 0.2, y: 0.4 + Math.random() * 0.3 },
        colors: colorSet,
        startVelocity: 35,
        gravity: 1,
        ticks: 200,
      });

      // Right burst
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 60,
        origin: { x: 0.75 + Math.random() * 0.2, y: 0.4 + Math.random() * 0.3 },
        colors: colorSet,
        startVelocity: 35,
        gravity: 1,
        ticks: 200,
      });
    }, 350);
  }, []);

  // ── Handle Blow ──
  const handleBlow = useCallback(() => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setCelebrating(true);

    // Slight delay before confetti
    setTimeout(() => {
      fireConfetti();
    }, 400);

    // Show birthday text
    setTimeout(() => {
      setShowText(true);
    }, 1200);
  }, [candlesLit, fireConfetti]);

  // ── Reset celebration ──
  const handleReset = useCallback(() => {
    setCandlesLit(true);
    setCelebrating(false);
    setShowText(false);
  }, []);

  // Pre-generate aurora blob positions
  const auroraBlobs = useMemo(
    () => [
      { bg: 'rgba(168,85,247,0.15)', w: 500, h: 500, top: '10%', left: '20%', cls: 'animate-aurora-1' },
      { bg: 'rgba(236,72,153,0.12)', w: 450, h: 450, top: '40%', left: '60%', cls: 'animate-aurora-2' },
      { bg: 'rgba(59,130,246,0.10)', w: 400, h: 400, top: '60%', left: '10%', cls: 'animate-aurora-3' },
    ],
    []
  );

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden px-4 py-20"
      style={{
        background: darkMode
          ? 'linear-gradient(135deg, #0b071e 0%, #1a0a2e 30%, #0f172a 60%, #0b071e 100%)'
          : 'linear-gradient(135deg, #1e1b4b 0%, #312e81 30%, #1e3a5f 60%, #1e1b4b 100%)',
      }}
    >
      {/* ── Aurora Background Blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {auroraBlobs.map((blob, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${blob.cls}`}
            style={{
              width: blob.w,
              height: blob.h,
              top: blob.top,
              left: blob.left,
              background: blob.bg,
              filter: 'blur(80px)',
            }}
          />
        ))}
      </div>

      {/* ── Subtle star-field ── */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-rose-400"
            style={{
              width: Math.random() * 2.5 + 1,
              height: Math.random() * 2.5 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ── Main Content ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        {/* Section Title */}
        <motion.div
          className="text-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="inline-block px-5 py-1.5 rounded-full text-sm font-semibold tracking-widest uppercase bg-rose-100 text-rose-600 border border-rose-200 backdrop-blur-md mb-4">
            🎂 Make a Wish
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-rose-900 mb-2"
            style={{ textShadow: '0 0 40px rgba(168,85,247,0.3)' }}
          >
            The Birthday{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">Celebration</span>
          </h2>
        </motion.div>

        {/* Cake Container */}
        <motion.div
          className="relative"
          animate={celebrating ? { y: [0, -10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Glow behind cake */}
          <div
            className="absolute inset-0 -inset-x-10 -inset-y-10 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(236,72,153,0.15), transparent 70%)',
              filter: 'blur(30px)',
            }}
          />
          <BirthdayCake onBlow={handleBlow} candlesLit={candlesLit} />
        </motion.div>

        {/* Instruction Text */}
        <AnimatePresence mode="wait">
          {candlesLit ? (
            <motion.div
              key="instruction"
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="text-rose-800 text-lg sm:text-xl font-medium"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                ✨ Tap the cake to blow out the candles! ✨
              </motion.p>
              <p className="text-rose-600 text-sm mt-2">Make a wish first...</p>
            </motion.div>
          ) : (
            showText && (
              <motion.div
                key="celebration-text"
                className="text-center"
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut', type: 'spring', bounce: 0.4 }}
              >
                <motion.h3
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-rose-900 mb-4"
                  style={{
                    textShadow:
                      '0 0 30px rgba(236,72,153,0.5), 0 0 60px rgba(168,85,247,0.3)',
                    fontFamily: "'Caveat', cursive",
                  }}
                  animate={{
                    textShadow: [
                      '0 0 30px rgba(236,72,153,0.5), 0 0 60px rgba(168,85,247,0.3)',
                      '0 0 50px rgba(236,72,153,0.7), 0 0 80px rgba(168,85,247,0.5)',
                      '0 0 30px rgba(236,72,153,0.5), 0 0 60px rgba(168,85,247,0.3)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Happy Birthday Muskan! 🎂
                </motion.h3>
                <motion.p
                  className="text-white/60 text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  May all your wishes come true! 🌟
                </motion.p>
              </motion.div>
            )
          )}
        </AnimatePresence>

        {/* Reset Button */}
        <AnimatePresence>
          {celebrating && showText && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              onClick={handleReset}
              className="mt-4 px-8 py-3 rounded-full font-semibold text-sm tracking-wide bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
            >
              🕯️ Light the candles again
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Celebration Effects Layer ── */}
      <AnimatePresence>
        {celebrating && (
          <>
            {/* Sparkle Particles */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {sparkles.map((s) => (
                <SparkleParticle key={s.id} x={s.x} y={s.y} delay={s.delay} size={s.size} />
              ))}
            </div>

            {/* Floating Balloons */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              {balloons.map((b) => (
                <Balloon
                  key={b.id}
                  color={b.color}
                  startX={b.startX}
                  delay={b.delay}
                  size={b.size}
                />
              ))}
            </div>

            {/* Screen flash */}
            <motion.div
              className="absolute inset-0 z-30 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.15, 0] }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8), transparent 70%)',
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* ── Bottom decorative gradient fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(11,7,30,0.8), transparent)',
        }}
      />
    </section>
  );
};

export default Celebration;