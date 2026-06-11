import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageSquare, Heart, Sparkles, Smile, Compass } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const getStatIcon = (id) => {
  switch (id) {
    case 1: return Calendar;
    case 2: return MessageSquare;
    case 3: return Smile;
    case 4: return Heart;
    case 5: return Sparkles;
    case 6: return Compass;
    default: return Heart;
  }
};

const Counter = ({ targetValue, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime;
    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressPercent = Math.min(progress / duration, 1);
      
      // Easing function (easeOutQuad)
      const easedProgress = progressPercent * (2 - progressPercent);
      const currentCount = Math.floor(easedProgress * targetValue);
      
      setCount(currentCount);

      if (progressPercent < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(animateCount);
  }, [hasStarted, targetValue, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}</span>;
};

const FriendshipStats = () => {
  return (
    <section id="stats" className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent via-purple-100/20 to-transparent dark:via-purple-950/5">
      
      {/* Background soft glowing lights */}
      <div className="absolute top-[30%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-sky-400/10 dark:bg-sky-950/10 blur-3xl" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-pink-400/10 dark:bg-pink-950/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-purple-500 font-bold uppercase tracking-widest text-sm bg-purple-100/50 dark:bg-purple-950/30 px-4 py-1.5 rounded-full">
              Our Friendship by the Numbers
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Friendship <span className="text-gradient">Statistics</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >
            Numbers can't define our bond, but they can surely show how much chaos, laughter, and coffee we've shared over the years!
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {birthdayData.statistics.map((stat, index) => {
            const Icon = getStatIcon(stat.id);
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center border-white/30 dark:border-white/5 bg-white/40 dark:bg-[#1a1236]/30 shadow-lg relative group overflow-hidden"
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>

                <h3 className="text-3xl sm:text-5xl font-black text-slate-800 dark:text-white mb-2 tracking-tight">
                  <Counter targetValue={stat.value} />
                  <span className="text-purple-500 dark:text-purple-400">{stat.suffix}</span>
                </h3>

                <p className="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FriendshipStats;