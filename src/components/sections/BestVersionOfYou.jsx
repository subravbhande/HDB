import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const BestVersionOfYou = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section id="qualities" className="py-32 px-4 md:px-8 lg:px-12 relative overflow-hidden bg-gradient-to-b from-purple-950/30 to-slate-950">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 100, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            The <span className="text-gradient">Best Version</span> of You
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            An award ceremony dedicated entirely to celebrating the extraordinary person you are.
          </p>
        </div>

        {/* Award Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {birthdayData.bestVersion.map((quality, index) => (
            <motion.div
              key={quality.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(quality.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setExpandedId(expandedId === quality.id ? null : quality.id)}
              className="group cursor-pointer h-80 relative"
            >
              <motion.div
                className={`relative w-full h-full rounded-3xl overflow-hidden backdrop-blur-xl bg-gradient-to-br ${quality.gradient} opacity-20 border border-white/20 shadow-2xl`}
                animate={{
                  scale: hoveredId === quality.id ? 1.05 : 1,
                  boxShadow:
                    hoveredId === quality.id
                      ? '0 0 40px rgba(168,85,247,0.5), 0 0 80px rgba(168,85,247,0.3)'
                      : '0 0 20px rgba(0,0,0,0.3)',
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow Border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    borderColor: hoveredId === quality.id ? `rgba(168,85,247,0.8)` : 'transparent',
                    boxShadow:
                      hoveredId === quality.id
                        ? 'inset 0 0 20px rgba(168,85,247,0.3)'
                        : 'none',
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="relative w-full h-full flex flex-col justify-between p-8">
                  {/* Top Section - Icon & Award Label */}
                  <div className="flex items-start justify-between">
                    <motion.div
                      animate={{
                        scale: hoveredId === quality.id ? 1.3 : 1,
                        rotate: hoveredId === quality.id ? [0, -10, 10, 0] : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="text-6xl"
                    >
                      {quality.emoji}
                    </motion.div>
                    <motion.div
                      className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-widest"
                      animate={{
                        opacity: hoveredId === quality.id ? 1 : 0.6,
                        scale: hoveredId === quality.id ? 1.1 : 1,
                      }}
                    >
                      ⭐ Award
                    </motion.div>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-2xl font-black text-white mb-3">{quality.title}</h3>
                    <motion.div
                      animate={{
                        maxHeight: expandedId === quality.id ? 200 : 0,
                        opacity: expandedId === quality.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-gray-200 leading-relaxed">
                        {quality.message}
                      </p>
                    </motion.div>
                  </div>

                  {/* Floating Particles on Hover */}
                  {hoveredId === quality.id &&
                    [...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
                        initial={{
                          x: 0,
                          y: 0,
                          opacity: 1,
                        }}
                        animate={{
                          x: Math.cos((i * Math.PI) / 2) * 60,
                          y: Math.sin((i * Math.PI) / 2) * 60,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 1.5,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16 text-slate-300"
        >
          <p className="text-sm">Click any award to read the full recognition</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BestVersionOfYou;