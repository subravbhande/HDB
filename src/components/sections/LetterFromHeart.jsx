import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const LetterFromHeart = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showText, setShowText] = useState(false);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.3,
        duration: 0.8,
      },
    }),
  };

  return (
    <section id="letter" className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-12 py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Aurora Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-3xl w-full relative z-10"
      >
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-black mb-4"
          >
            A Letter From The <span className="text-gradient">Heart</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-slate-300"
          >
            An intimate message written especially for you.
          </motion.p>
        </div>

        {/* Envelope */}
        {!isOpened ? (
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.button
              onClick={() => {
                setIsOpened(true);
                setTimeout(() => setShowText(true), 1000);
              }}
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="relative bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg p-12 shadow-2xl cursor-pointer"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Envelope Body */}
                <div className="relative w-80 h-56 bg-white rounded-lg shadow-2xl overflow-hidden">
                  {/* Flap */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-purple-300 to-pink-300 transform-gpu origin-top"
                    style={{
                      clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                    }}
                  />

                  {/* Envelope Lines */}
                  <div className="absolute top-1/2 left-0 right-0 w-full h-0.5 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

                  {/* Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Heart className="w-16 h-16 text-pink-400" fill="currentColor" />
                    </motion.div>
                  </div>

                  {/* Glow */}
                  <motion.div
                    className="absolute inset-0 border-2 border-transparent"
                    animate={{
                      borderColor: ['rgba(168,85,247,0)', 'rgba(168,85,247,0.5)', 'rgba(168,85,247,0)'],
                      boxShadow: [
                        'inset 0 0 0 rgba(168,85,247,0)',
                        'inset 0 0 20px rgba(168,85,247,0.3)',
                        'inset 0 0 0 rgba(168,85,247,0)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>

                {/* Click Text */}
                <motion.p
                  className="text-center mt-8 text-slate-600 text-sm font-semibold"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Click to open 💌
                </motion.p>
              </motion.div>
            </motion.button>
          </motion.div>
        ) : (
          /* Letter Content */
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="bg-gradient-to-br from-white/95 to-slate-50 backdrop-blur-md rounded-3xl p-12 shadow-2xl border border-white/40"
              initial={{ rotateZ: -10 }}
              animate={{ rotateZ: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Glow Border */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent"
                animate={{
                  borderColor: ['rgba(168,85,247,0.3)', 'rgba(168,85,247,0.8)', 'rgba(168,85,247,0.3)'],
                  boxShadow: [
                    'inset 0 0 20px rgba(168,85,247,0.1)',
                    'inset 0 0 40px rgba(168,85,247,0.3)',
                    'inset 0 0 20px rgba(168,85,247,0.1)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Letter Content */}
              <div className="relative z-10">
                {/* Salutation */}
                {showText && (
                  <motion.h3
                    custom={0}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-2xl font-handwritten text-pink-600 mb-6"
                  >
                    {birthdayData.letter.salutation}
                  </motion.h3>
                )}

                {/* Paragraphs */}
                {showText &&
                  birthdayData.letter.paragraphs.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      custom={i + 1}
                      variants={textVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-slate-700 text-lg leading-relaxed mb-6 font-light"
                    >
                      {paragraph}
                    </motion.p>
                  ))}

                {/* Valediction */}
                {showText && (
                  <motion.div
                    custom={birthdayData.letter.paragraphs.length + 1}
                    variants={textVariants}
                    initial="hidden"
                    animate="visible"
                    className="mt-12 text-right"
                  >
                    <p className="text-slate-600 mb-2">{birthdayData.letter.valediction}</p>
                    <p className="text-pink-600 font-handwritten text-2xl">
                      {birthdayData.letter.signature}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Decorative Elements */}
            {showText && (
              <>
                <motion.div
                  className="absolute -top-8 -right-8 text-6xl opacity-30"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  💌
                </motion.div>
                <motion.div
                  className="absolute -bottom-8 -left-8 text-6xl opacity-30"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  💝
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default LetterFromHeart;