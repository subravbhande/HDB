import { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const SpecialMoments = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setActiveIndex((prev) => (prev + newDirection + birthdayData.specialMoments.length) % birthdayData.specialMoments.length);
  };

  return (
    <section id="moments" className="min-h-screen py-24 px-4 md:px-8 lg:px-12 relative overflow-hidden bg-gradient-to-b from-purple-950/30 to-slate-950">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            Her Special <span className="text-gradient">Moments</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            A cinematic journey through the moments that made us smile, cry, and cherish our bond.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative h-screen max-h-96 md:max-h-screen flex items-center justify-center overflow-hidden">
          {birthdayData.specialMoments.map((moment, index) => (
            <motion.div
              key={moment.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate={activeIndex === index ? 'center' : 'exit'}
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
              }}
              className="absolute w-full"
            >
              <motion.div
                className="relative h-64 md:h-screen max-h-screen w-full rounded-3xl overflow-hidden"
                layoutId={`slide-${index}`}
              >
                {/* Background Image */}
                <motion.img
                  src={moment.photo}
                  alt={moment.caption}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1 }}
                />

                {/* Parallax Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                  animate={{ opacity: [0.6, 0.8, 0.6] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Glow Border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-purple-500/30"
                  animate={{
                    boxShadow: [
                      'inset 0 0 20px rgba(168,85,247,0.3)',
                      'inset 0 0 40px rgba(168,85,247,0.6)',
                      'inset 0 0 20px rgba(168,85,247,0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Content */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-8 md:p-16"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <motion.div
                    className="max-w-2xl"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <motion.h3
                      className="text-4xl md:text-5xl font-black text-white mb-4"
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {moment.caption}
                    </motion.h3>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                      {moment.memory}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Floating Particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
                    animate={{
                      x: [0, Math.random() * 200 - 100],
                      y: [0, -Math.random() * 300],
                      opacity: [1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.4,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-8 mt-12">
          <motion.button
            onClick={() => paginate(-1)}
            className="px-8 py-3 rounded-full bg-purple-500/20 hover:bg-purple-500/40 text-white font-semibold transition-colors border border-purple-500/40"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ← Previous
          </motion.button>
          <motion.button
            onClick={() => paginate(1)}
            className="px-8 py-3 rounded-full bg-purple-500/20 hover:bg-purple-500/40 text-white font-semibold transition-colors border border-purple-500/40"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Next →
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {birthdayData.specialMoments.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeIndex
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 w-8'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SpecialMoments;