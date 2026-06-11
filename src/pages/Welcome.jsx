import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Welcome = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = "To the most amazing person...";
  
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
    return () => clearInterval(typingInterval);
  }, []);

  // Generate random background animations
  const backgroundElements = useMemo(() => {
    return [...Array(20)].map(() => ({
      // eslint-disable-next-line react-hooks/purity
      width: Math.random() * 20 + 5,
      // eslint-disable-next-line react-hooks/purity
      height: Math.random() * 20 + 5,
      // eslint-disable-next-line react-hooks/purity
      left: `${Math.random() * 100}%`,
      // eslint-disable-next-line react-hooks/purity
      top: `${Math.random() * 100}%`,
      // eslint-disable-next-line react-hooks/purity
      duration: Math.random() * 3 + 2,
      // eslint-disable-next-line react-hooks/purity
      delay: Math.random() * 2
    }));
  }, []);

  return (
    <PageTransition className="flex items-center justify-center relative overflow-hidden">
      {/* Interactive Background Elements specific to Welcome */}
      <div className="absolute inset-0 pointer-events-none">
        {backgroundElements.map((el, i) => (
          <motion.div
            key={i}
            className="absolute bg-primary-400 rounded-full mix-blend-screen opacity-20"
            style={{
              width: el.width,
              height: el.height,
              left: el.left,
              top: el.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: el.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: el.delay
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="glass rounded-3xl p-8 sm:p-12 md:p-16 border-white/40 bg-white/40 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100/30 to-secondary-100/30 -z-10" />
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              A Special Journey
              <Sparkles className="w-4 h-4" />
            </div>
          </motion.div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl text-slate-600 font-sans font-medium mb-4 h-12">
            {typedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-1 bg-primary-400 h-8 ml-1 align-middle"
            />
          </h2>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-black mb-8 text-gradient pb-2"
          >
            Happy Birthday!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 1 }}
            className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Today is all about you. I've prepared a little something to celebrate our friendship, the memories we've made, and the amazing person you are.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.5, duration: 0.8 }}
          >
            <button
              onClick={() => navigate('/timeline')}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary-500 text-white rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary-300"
            >
              <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-out -skew-x-12 -translate-x-full" />
              <span>Start the Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Welcome;