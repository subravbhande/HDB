import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { birthdayData } from '../../config/birthdayData';

const CelebrationExperience = () => {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [balloons, setBalloons] = useState([]);
  const [showWishModal, setShowWishModal] = useState(false);
  const [wish, setWish] = useState("");
  const [wishSubmitted, setWishSubmitted] = useState(false);
  
  const canvasRef = useRef(null);

  // Spawn floating balloons
  useEffect(() => {
    const colors = ['bg-pink-500', 'bg-purple-500', 'bg-sky-500', 'bg-amber-400', 'bg-teal-400', 'bg-rose-400'];
    const initialBalloons = [...Array(12)].map((_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      left: Math.random() * 85 + 5,
      delay: Math.random() * 8,
      size: Math.random() * 30 + 50, // 50px to 80px
      speed: Math.random() * 10 + 12 // 12s to 22s duration
    }));
    setBalloons(initialBalloons);
  }, []);

  const popBalloon = (id) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    // Small confetti splash at pop location
    confetti({
      particleCount: 15,
      spread: 30,
      colors: ['#a855f7', '#ec4899', '#f59e0b']
    });
  };

  const blowCandle = (index) => {
    if (!candlesLit[index]) return;
    
    const newCandles = [...candlesLit];
    newCandles[index] = false;
    setCandlesLit(newCandles);

    // Small spark when blowing out
    confetti({
      particleCount: 10,
      spread: 20,
      origin: { y: 0.7 }
    });

    // Check if all candles are blown
    if (newCandles.every(lit => !lit)) {
      triggerBigCelebration();
    }
  };

  const triggerBigCelebration = () => {
    setCelebrationActive(true);
    
    // Massive dual side confetti explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        setShowWishModal(true); // Open wish modal after confetti
        return;
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  // Canvas Fireworks simulation
  useEffect(() => {
    if (!celebrationActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId;
    let particles = [];

    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const handleResize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    class FireworkParticle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 4 + 1;
        this.friction = 0.95;
        this.gravity = 0.08;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
      }

      update() {
        this.speed *= this.friction;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + this.gravity;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const fireworkColors = ['#ff007f', '#a855f7', '#00f2fe', '#f59e0b', '#00ff87', '#ec4899'];

    const spawnFirework = () => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height * 0.5);
      const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      for (let i = 0; i < 40; i++) {
        particles.push(new FireworkParticle(x, y, color));
      }
    };

    let timer = 0;
    const loop = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (timer % 45 === 0) {
        spawnFirework();
      }
      timer++;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }

      animFrameId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, [celebrationActive]);

  const submitWish = (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setWishSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.4 }
    });
    setTimeout(() => {
      setShowWishModal(false);
    }, 3000);
  };

  const resetCake = () => {
    setCandlesLit([true, true, true]);
    setCelebrationActive(false);
    setWish("");
    setWishSubmitted(false);
  };

  return (
    <section id="celebration" className="py-24 relative overflow-hidden bg-slate-950 text-white min-h-screen flex flex-col justify-center items-center">
      
      {/* Canvas for fireworks */}
      {celebrationActive && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />
      )}

      {/* Floating Balloons Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            onClick={() => popBalloon(b.id)}
            className={`absolute rounded-full pointer-events-auto cursor-crosshair opacity-80 shadow-lg ${b.color} flex flex-col justify-center items-center`}
            style={{
              width: b.size,
              height: b.size * 1.2,
              left: `${b.left}%`,
              bottom: `-150px`,
            }}
            animate={{
              y: -window.innerHeight - 300,
              x: [0, Math.random() * 60 - 30, 0]
            }}
            transition={{
              duration: b.speed,
              delay: b.delay,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {/* Balloon knot and thread */}
            <div className="absolute bottom-[-6px] w-2 h-2 border-t-4 border-r-4 border-inherit rotate-45" />
            <div className="absolute bottom-[-50px] w-0.5 h-12 bg-white/20" />
            <Heart className="w-4 h-4 text-white/30 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 z-20 flex flex-col items-center relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-pink-400 font-bold uppercase tracking-widest text-sm bg-pink-900/30 px-4 py-1.5 rounded-full border border-pink-500/20">
              Let's Party
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Birthday Celebration <span className="text-gradient bg-gradient-to-r from-pink-400 via-purple-400 to-amber-300">Experience</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            Make a silent wish and blow out the candles by tapping on each flame. Watch the magic unlock!
          </motion.p>
        </div>

        {/* Cake rendering */}
        <div className="relative flex flex-col items-center justify-center min-h-[300px] mb-12 select-none scale-90 sm:scale-100">
          
          {/* Candles Shelf */}
          <div className="flex gap-10 absolute bottom-[180px] z-30">
            {candlesLit.map((lit, idx) => (
              <div 
                key={idx} 
                className="relative cursor-pointer flex flex-col items-center"
                onClick={() => blowCandle(idx)}
              >
                {/* Flame */}
                <AnimatePresence>
                  {lit && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.15, 0.95, 1], y: [0, -2, 0] }}
                      exit={{ opacity: 0, scale: 0, y: -20 }}
                      transition={{ 
                        scale: { duration: 0.3 }, 
                        y: { repeat: Infinity, duration: 0.8, ease: "easeInOut" } 
                      }}
                      className="absolute top-[-30px] w-5 h-7 rounded-full bg-gradient-to-t from-amber-400 via-red-500 to-transparent flex items-center justify-center shadow-lg shadow-amber-500/50"
                      style={{ transformOrigin: 'bottom center' }}
                    >
                      <Flame className="w-3.5 h-3.5 text-yellow-300 fill-current opacity-80" />
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Candle Body */}
                <div className="w-3.5 h-12 rounded-t bg-gradient-to-b from-purple-400 to-pink-500 border-t border-purple-300 shadow-inner" />
              </div>
            ))}
          </div>

          {/* 2-Tier Birthday Cake */}
          <div className="flex flex-col items-center relative z-20">
            
            {/* Top Tier */}
            <div className="w-48 h-20 rounded-t-3xl bg-gradient-to-b from-pink-300 to-pink-400 border-b border-pink-400 shadow-lg relative flex justify-center overflow-hidden">
              {/* Dripping frosting effect */}
              <div className="absolute top-0 inset-x-0 h-4 bg-white rounded-b-xl flex gap-1 justify-around">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-6 h-6 bg-white rounded-full -mt-2" />
                ))}
              </div>
            </div>

            {/* Bottom Tier */}
            <div className="w-64 h-24 rounded-t-3xl bg-gradient-to-b from-purple-500 to-purple-600 border-b border-purple-700 shadow-lg relative flex justify-center overflow-hidden">
              {/* Dripping frosting effect */}
              <div className="absolute top-0 inset-x-0 h-4 bg-pink-200 rounded-b-xl flex gap-1 justify-around">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-6 h-6 bg-pink-200 rounded-full -mt-2" />
                ))}
              </div>
            </div>

            {/* Cake Plate */}
            <div className="w-80 h-4 bg-slate-300 rounded-full shadow-2xl border-b-2 border-slate-400" />
          </div>

          {/* Reset button if already blown */}
          {celebrationActive && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={resetCake}
              className="absolute bottom-[-70px] px-5 py-2.5 bg-white/10 hover:bg-white/15 text-xs font-bold rounded-full border border-white/10 transition-colors"
            >
              Relight Candles 🕯️
            </motion.button>
          )}

        </div>

        {/* Wish Modal */}
        <AnimatePresence>
          {showWishModal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass p-8 sm:p-10 rounded-3xl border-white/10 max-w-md w-full text-center shadow-2xl bg-white/10 mt-8 relative"
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setShowWishModal(false)}
                  className="text-white/60 hover:text-white p-1"
                >
                  ✕
                </button>
              </div>

              {!wishSubmitted ? (
                <form onSubmit={submitWish}>
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white mx-auto mb-6 shadow-md shadow-pink-500/20">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mb-2 text-white">
                    Make a Wish, {birthdayData.friendName}! 🌟
                  </h3>
                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                    Type your secret birthday wish below. It will float straight to the stars and come true!
                  </p>
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="I wish that..."
                    className="w-full px-5 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 text-sm mb-5 text-center font-semibold"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold shadow-lg shadow-pink-500/25 hover:scale-105 active:scale-95 transition-transform"
                  >
                    Send to the Stars ✨
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <Sparkles className="w-8 h-8 animate-spin-slow" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mb-3 text-white">
                    Wish Transmitted! 🌠
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-350 max-w-xs mx-auto">
                    Your wish is heading up into the cosmos. May all your dreams and goals blossom this year, Muskan!
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default CelebrationExperience;