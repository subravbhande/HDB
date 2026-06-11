import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayData } from '../../config/birthdayData';

const FinalSurpriseExperience = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000),
      setTimeout(() => setStep(2), 4000),
      setTimeout(() => setStep(3), 7000),
      setTimeout(() => setStep(4), 10000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-12 py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950 to-black">
      {/* Night Sky with Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Fireflies */}
      {step >= 2 &&
        [...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full blur-sm pointer-events-none"
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

      {/* Floating Hearts */}
      {step >= 3 &&
        [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400 text-2xl pointer-events-none"
            animate={{
              y: [0, -300],
              x: [0, Math.random() * 200 - 100],
              opacity: [0.8, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-50px',
            }}
          >
            ❤️
          </motion.div>
        ))}

      {/* Floating Photos */}
      {step >= 2 &&
        birthdayData.endingSlideshow.map((photo, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 md:w-48 md:h-48 rounded-lg overflow-hidden pointer-events-none"
            initial={{
              opacity: 0,
              scale: 0,
              x: Math.random() * 200 - 100,
              y: Math.random() * 200 - 100,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0.8],
              x: [
                Math.random() * 200 - 100,
                Math.random() * 400 - 200,
                Math.random() * 200 - 100,
              ],
              y: [
                Math.random() * 200 - 100,
                Math.random() * 400 - 200,
                Math.random() * 200 - 100,
              ],
              rotate: [0, 360],
            }}
            transition={{
              duration: 6 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <img
              src={photo}
              alt="Ending"
              className="w-full h-full object-cover rounded-lg"
            />
          </motion.div>
        ))}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl w-full relative z-10 text-center space-y-12"
      >
        {/* First Message */}
        {step >= 1 && (
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white leading-tight">
              You are one of the most<br />
              <span className="text-gradient">wonderful people</span>
              <br />I have ever met.
            </h2>
          </motion.div>
        )}

        {/* Second Message */}
        {step >= 2 && (
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <p className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text">
              Thank you for all the memories.
            </p>
          </motion.div>
        )}

        {/* Third Message */}
        {step >= 3 && (
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            <p className="text-4xl md:text-5xl font-black text-white">
              Happy Birthday
            </p>
          </motion.div>
        )}

        {/* Final Celebration */}
        {step >= 4 && (
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="pt-12"
          >
            <motion.div
              className="flex items-center justify-center gap-4 text-5xl md:text-6xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="text-pink-500" size={60} fill="currentColor" />
              <span className="text-white font-black">BEST FRIEND</span>
              <Heart className="text-pink-500" size={60} fill="currentColor" />
            </motion.div>

            <motion.p
              className="mt-8 text-3xl font-black text-gradient"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              FOREVER ❤️
            </motion.p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default FinalSurpriseExperience;