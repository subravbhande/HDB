import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Star, Sparkles, Heart, Music, Crown, Shield, Eye } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const iconMap = {
  sun: Sun,
  star: Star,
  sparkles: Sparkles,
  heart: Heart,
  music: Music,
  crown: Crown,
  shield: Shield,
  eye: Eye,
};

const WhatMakesYouUnique = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="unique"
      className="py-32 px-4 md:px-8 lg:px-12 relative overflow-hidden bg-gradient-to-b from-slate-950 to-purple-950/30"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            What Makes You <span className="text-gradient">Unique</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            The qualities that make you absolutely irreplaceable.
          </p>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {birthdayData.uniqueCompliments.map((compliment, index) => {
            const Icon = iconMap[compliment.icon] || Heart;
            return (
              <motion.div
                key={compliment.id}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredId(compliment.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative h-48"
              >
                <motion.div
                  className="relative w-full h-full rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-400/20 to-pink-400/20 border border-white/30 p-8 flex flex-col items-center justify-center text-center overflow-hidden cursor-pointer"
                  animate={{
                    scale: hoveredId === compliment.id ? 1.1 : 1,
                    y: hoveredId === compliment.id ? -10 : 0,
                    boxShadow:
                      hoveredId === compliment.id
                        ? '0 0 40px rgba(168,85,247,0.6), 0 20px 40px rgba(0,0,0,0.3)'
                        : '0 0 20px rgba(0,0,0,0.2)',
                  }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ rotate: 2 }}
                >
                  {/* Glow Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-transparent opacity-0 group-hover:opacity-100"
                    animate={{
                      borderColor:
                        hoveredId === compliment.id
                          ? 'rgba(168,85,247,0.8)'
                          : 'rgba(168,85,247,0.2)',
                      boxShadow:
                        hoveredId === compliment.id
                          ? 'inset 0 0 20px rgba(168,85,247,0.4)'
                          : 'inset 0 0 0 rgba(0,0,0,0)',
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      animate={{
                        scale: hoveredId === compliment.id ? 1.3 : 1,
                        rotate: hoveredId === compliment.id ? [0, -10, 10, 0] : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="mb-4 text-purple-300"
                    >
                      <Icon size={40} className="mx-auto" />
                    </motion.div>

                    <p className="text-white font-semibold text-sm leading-relaxed">
                      {compliment.text}
                    </p>
                  </div>

                  {/* Floating Particles */}
                  {hoveredId === compliment.id &&
                    [...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
                        initial={{
                          x: 0,
                          y: 0,
                          opacity: 1,
                        }}
                        animate={{
                          x: Math.cos((i * Math.PI) / 3) * 80,
                          y: Math.sin((i * Math.PI) / 3) * 80,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 1.5,
                          ease: 'easeOut',
                        }}
                      />
                    ))}

                  {/* Tilt Effect Based on Mouse */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                    style={{
                      background:
                        hoveredId === compliment.id
                          ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1), transparent)`
                          : 'transparent',
                    }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default WhatMakesYouUnique;