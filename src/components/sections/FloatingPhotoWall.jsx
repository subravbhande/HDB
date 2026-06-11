import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayData } from '../../config/birthdayData';

const FloatingPhotoWall = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    // Initialize positions
    setPositions(
      birthdayData.polaroids.map((_, i) => ({
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
        rotation: Math.random() * 30 - 15,
      }))
    );
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <section
      id="wall"
      className="min-h-screen py-24 px-4 md:px-8 lg:px-12 relative overflow-hidden bg-gradient-to-b from-purple-950/30 to-slate-950"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            Wall of Beautiful <span className="text-gradient">Photos</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            An infinite floating gallery that feels like magic.
          </p>
        </div>
      </motion.div>

      {/* Floating Photo Container */}
      <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {birthdayData.polaroids.map((polaroid, index) => (
          <motion.div
            key={polaroid.id}
            className="absolute group"
            initial={{
              x: positions[index]?.x || 0,
              y: positions[index]?.y || 0,
              rotate: positions[index]?.rotation || 0,
            }}
            animate={{
              x: (positions[index]?.x || 0) + (mousePosition.x - 0.5) * 100,
              y: (positions[index]?.y || 0) + (mousePosition.y - 0.5) * 100,
              z: 10,
            }}
            transition={{
              x: { type: 'spring', stiffness: 100, damping: 30 },
              y: { type: 'spring', stiffness: 100, damping: 30 },
            }}
            whileHover={{
              scale: 1.3,
              zIndex: 50,
              rotate: 0,
            }}
            style={{
              top: `${polaroid.top}`,
              left: `${polaroid.left}`,
              zIndex: polaroid.depth,
            }}
          >
            <motion.div
              className="relative w-56 h-64 bg-white rounded-lg shadow-2xl overflow-hidden cursor-pointer"
              whileHover={{
                boxShadow: '0 0 60px rgba(168,85,247,0.8)',
              }}
            >
              {/* Glow Aura */}
              <motion.div
                className="absolute inset-0 rounded-lg border-2 border-transparent opacity-0 group-hover:opacity-100"
                animate={{
                  borderColor: ['rgba(168,85,247,0)', 'rgba(168,85,247,0.8)', 'rgba(168,85,247,0)'],
                  boxShadow: [
                    'inset 0 0 0 rgba(168,85,247,0)',
                    'inset 0 0 30px rgba(168,85,247,0.4)',
                    'inset 0 0 0 rgba(168,85,247,0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Image Container */}
              <div className="relative w-full h-3/4 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                <motion.img
                  src={polaroid.photo}
                  alt={polaroid.caption}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Floating Particles on Hover */}
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
                    animate={{
                      x: [0, Math.random() * 100 - 50],
                      y: [0, -Math.random() * 150],
                      opacity: [1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </div>

              {/* Caption Area (Polaroid Style) */}
              <div className="relative w-full h-1/4 bg-white p-3 flex items-center justify-center">
                <p className="text-center text-xs font-handwritten text-gray-700">
                  {polaroid.caption}
                </p>
              </div>

              {/* Dynamic Layering */}
              <motion.div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-30 bg-gradient-to-br from-purple-400 to-pink-400"
                animate={{
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Info Text */}
      <motion.div
        className="text-center mt-16 text-slate-300 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <p className="text-sm">Move your mouse to interact with the wall • Hover to enlarge photos</p>
      </motion.div>
    </section>
  );
};

export default FloatingPhotoWall;