import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Smile, HelpCircle, Star, Sparkles, Zap, Award } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const getQualityIcon = (title) => {
  switch (title.toLowerCase()) {
    case 'your kindness': return Heart;
    case 'your smile': return Smile;
    case 'your support': return HelpCircle;
    case 'your determination': return Star;
    case 'your humour': return Zap;
    case 'your positivity': return Sparkles;
    default: return Award;
  }
};

const QualityCard = ({ quality }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  /* eslint-disable react-hooks/static-components */
  const Icon = getQualityIcon(quality.title);
  /* eslint-enable react-hooks/static-components */

  // Generate random offsets for floating effect - use useMemo to prevent re-calculation
  const animations = useMemo(() => {
    return {
      // eslint-disable-next-line react-hooks/purity
      driftY: [0, Math.random() * -15 - 5, 0],
      // eslint-disable-next-line react-hooks/purity
      duration: Math.random() * 4 + 4,
      // eslint-disable-next-line react-hooks/purity
      delay: Math.random() * 2
    };
  }, []);

  return (
    <motion.div
      animate={{ y: animations.driftY }}
      transition={{ duration: animations.duration, repeat: Infinity, ease: "easeInOut", delay: animations.delay }}
      className="w-full h-80 perspective-1000 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative w-full h-full transform-style-3d shadow-xl rounded-3xl"
      >
        
        {/* Card Front */}
        <div className="absolute inset-0 w-full h-full backface-hidden glass rounded-3xl p-8 flex flex-col justify-between border-white/40 dark:border-white/5 bg-white/30 dark:bg-[#1a1236]/30">
          
          <div className="flex justify-between items-start">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${quality.color} flex items-center justify-center text-white shadow-lg shadow-pink-500/10`}>
              <Icon className="w-7 h-7" />
            </div>
            <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest bg-slate-200/50 dark:bg-white/5 px-2.5 py-1 rounded-full">
              Amazing you
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
              {quality.title}
            </h3>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              {quality.short}
            </p>
          </div>

          <div className="text-xs font-semibold text-purple-500 dark:text-purple-400 flex items-center gap-1">
            <span>Hover to reveal</span>
            <motion.span 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            >
              →
            </motion.span>
          </div>

        </div>

        {/* Card Back */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-purple-900 to-[#120b2d] rounded-3xl p-8 flex flex-col justify-between text-white border border-purple-500/20 shadow-2xl">
          
          <div>
            <h4 className="text-xl font-extrabold mb-4 text-gradient bg-gradient-to-r from-pink-300 via-purple-300 to-amber-300">
              {quality.title}
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-200 opacity-95">
              {quality.description}
            </p>
          </div>

          <div className="font-handwritten text-xl text-pink-300 text-right">
            You shine so bright! ✨
          </div>

        </div>

      </motion.div>
    </motion.div>
  );
};

const AmazingQualities = () => {
  return (
    <section id="qualities" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-transparent">
      
      {/* Background radial soft light */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-purple-500/5 dark:bg-purple-950/5 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm bg-pink-100/50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full">
              Why You're Special
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Things That Make You <span className="text-gradient">Amazing</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
          >
            Every single day you bring something wonderful to the world. Here are just a few reasons why you are an absolutely incredible best friend.
          </motion.p>
        </div>

        {/* Qualities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {birthdayData.qualities.map((quality, index) => (
            <QualityCard key={quality.id} quality={quality} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AmazingQualities;