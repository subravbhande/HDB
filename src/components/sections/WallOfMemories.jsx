import { motion } from 'framer-motion';
import { Sparkles, Camera } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const PolaroidCard = ({ item, index }) => {
  // Translate depth (1, 2, 3) to scroll speed scaling / float durations
  const driftY = [0, item.depth * -8 - 4, 0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
      animate={{ y: driftY }}
      className="absolute max-w-[200px] sm:max-w-[240px] cursor-pointer"
      style={{
        top: item.top,
        left: item.left,
        zIndex: item.depth * 10
      }}
    >
      <motion.div
        whileHover={{ 
          scale: 1.12, 
          rotate: 0, 
          zIndex: 99,
          boxShadow: "0 25px 50px -12px rgba(236, 72, 153, 0.4)"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ rotate: item.rotation }}
        className="bg-white dark:bg-slate-900 p-3 sm:p-4 pb-6 sm:pb-8 rounded-xl shadow-xl border border-slate-200/50 dark:border-white/5 relative group"
      >
        {/* Polaroid Image Frame */}
        <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-950 mb-3 sm:mb-4">
          <img
            src={item.photo}
            alt={item.caption}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
          />
          <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Polaroid Handwritten Caption */}
        <div className="text-center font-handwritten text-lg sm:text-xl text-slate-800 dark:text-slate-100 tracking-wide rotate-[-1deg] group-hover:text-pink-500 transition-colors">
          {item.caption}
        </div>

        {/* Small photo pin detail */}
        <div className="absolute top-[-8px] left-[45%] w-6 h-4 bg-purple-500/20 backdrop-blur-sm rounded-sm rotate-[-5deg] border-t border-white/20" />
      </motion.div>
    </motion.div>
  );
};

const WallOfMemories = () => {
  return (
    <section id="wall" className="py-24 relative overflow-hidden h-[950px] sm:h-[1200px] bg-slate-50/50 dark:bg-transparent">
      
      {/* Background soft lighting */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-pink-500/5 dark:bg-pink-950/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 h-full relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-pink-500 font-bold uppercase tracking-widest text-sm bg-pink-100/50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full">
              Piles of Fun
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black mt-4 mb-6"
          >
            Wall of <span className="text-gradient">Memories</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed"
          >
            An infinite collage board of snapshots. Move your mouse or tap to inspect the polaroid clips and read their captions!
          </motion.p>
        </div>

        {/* Polaroid Board Workspace */}
        <div className="relative w-full h-[700px] sm:h-[950px] border border-dashed border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden bg-white/10 dark:bg-[#1a1236]/10 backdrop-blur-[2px]">
          
          {/* Decorative icons inside grid */}
          <div className="absolute top-8 left-8 text-slate-300 dark:text-slate-700/50"><Camera className="w-16 h-16" /></div>
          <div className="absolute bottom-8 right-8 text-slate-300 dark:text-slate-700/50"><Sparkles className="w-16 h-16" /></div>

          {/* Render polaroids */}
          {birthdayData.polaroids.map((item, idx) => (
            <PolaroidCard key={item.id} item={item} index={idx} />
          ))}

        </div>

      </div>
    </section>
  );
};

export default WallOfMemories;